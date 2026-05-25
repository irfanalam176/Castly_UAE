// import { View, StyleSheet, FlatList, Keyboard } from 'react-native';
// import React, { useMemo } from 'react';
// import ChatHeader from '../../../components/chat/ChatHeader';
// import ScreenWrapper from '../../../components/layout/ScreenWrapper';
// import MessageBox, { SenderInfo } from '../../../components/chat/MessageBox';
// import { correctSize } from '../../../utils';
// import { colors } from '../../../utils/colors';
// import MessageInput from '../../../components/chat/MessageInput';
// import {
//   KeyboardAvoidingView,
//   KeyboardStickyView,
// } from 'react-native-keyboard-controller';
// import { useRoute } from '@react-navigation/native';
// import {
//   useGetChatQuery,
//   useMessageSendMutation,
// } from '../../../services/messageApi';
// import Toast from 'react-native-toast-message';
// import ChatSkeleton from '../../../components/shimmers/ChatSkeleton';

// const getInitials = (name: string) =>
//   name
//     ?.split(' ')
//     .map(w => w[0])
//     .join('')
//     .toUpperCase()
//     .slice(0, 2) ?? '?';

// const ChatScreen = () => {
//   const Route = useRoute<any>();
//   const { conversationId } = Route.params;

//   const {
//     data: chatData,
//     isLoading: chatLoading,
//     error: chatError,
//   } = useGetChatQuery({ conversationId });

//   const [messageSend, { isLoading: isSending }] = useMessageSendMutation();

//   if (chatError) {
//     Toast.show({
//       type: 'error',
//       text1: 'Something went wrong while fetching chat',
//     });
//   }

//   const brand = chatData?.conversation?.brand;
//   const talent = chatData?.conversation?.talent;

//   const brandName = brand?.brandName ?? '';
//   const brandAvatarUrl = brand?.brandLogoUrl ?? null;
//   const brandInitials = getInitials(brandName);

//   const talentName = talent?.fullName ?? '';
//   const talentAvatarUrl = talent?.avatarUrl ?? null;
//   const talentInitials = getInitials(talentName);

//   // ── Built once, passed as a single prop to every MessageBox ──────────────
//   const senderInfo: SenderInfo = useMemo(
//     () => ({
//       myRole: 'talent', // swap with auth context when ready
//       brandName,
//       brandAvatarUrl,
//       brandInitials,
//       talentName,
//       talentAvatarUrl,
//       talentInitials,
//     }),
//     [
//       brandName,
//       brandAvatarUrl,
//       brandInitials,
//       talentName,
//       talentAvatarUrl,
//       talentInitials,
//     ],
//   );

//   async function handleSend(text: string) {
//     const trimmed = text.trim();
//     if (!trimmed) return;

//     Keyboard.dismiss();

//     try {
//       await messageSend({
//         conversationId,
//         text: trimmed,
//       }).unwrap();
//     } catch (error) {
//       Toast.show({
//         type: 'error',
//         text1: 'Failed to send message. Please try again.',
//       });
//     }
//   }

//   return (
//     <KeyboardAvoidingView style={{ flex: 1 }}>
//       <ScreenWrapper>
//         <ChatHeader
//           name={brandName}
//           brandLogo={brandAvatarUrl}
//           onMore={() => {}}
//         />

//         <View style={styles.body}>
//           {chatLoading ? (
//             <ChatSkeleton />
//           ) : (
//             <FlatList
//               data={chatData?.messages}
//               keyExtractor={item => item.id}
//               renderItem={({ item }) => (
//                 <MessageBox item={item} senderInfo={senderInfo} />
//               )}
//               contentContainerStyle={styles.listContent}
//               showsVerticalScrollIndicator={false}
//             />
//           )}
//         </View>

//         <KeyboardStickyView>
//           <MessageInput onSend={handleSend} disabled={isSending} />
//         </KeyboardStickyView>
//       </ScreenWrapper>
//     </KeyboardAvoidingView>
//   );
// };

// export default ChatScreen;

// const styles = StyleSheet.create({
//   body: {
//     flex: 1,
//     backgroundColor: colors.lightBlue_5,
//   },
//   listContent: {
//     paddingHorizontal: correctSize(16),
//     paddingVertical: correctSize(12),
//   },
// });

import { View, StyleSheet, FlatList, Keyboard } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import ChatHeader from '../../../components/chat/ChatHeader';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import MessageBox, { SenderInfo } from '../../../components/chat/MessageBox';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import MessageInput from '../../../components/chat/MessageInput';
import Typing from '../../../components/chat/Typing';
import {
  KeyboardAvoidingView,
  KeyboardStickyView,
} from 'react-native-keyboard-controller';
import { useRoute } from '@react-navigation/native';
import {
  useGetChatQuery,
  useMessageSendMutation,
} from '../../../services/messageApi';
import Toast from 'react-native-toast-message';
import ChatSkeleton from '../../../components/shimmers/ChatSkeleton';
import { getSocket } from '../../../services/socket';
import { setActiveChatId } from '../../../redux/stores/socketMiddleware';

const getInitials = (name: string) =>
  name
    ?.split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?';

const ChatScreen = () => {
  const Route = useRoute<any>();
  const { conversationId } = Route.params;
  const flatListRef = useRef<FlatList>(null);

  const {
    data: chatData,
    isLoading: chatLoading,
    error: chatError,
  } = useGetChatQuery({ conversationId });

  const [messageSend, { isLoading: isSending }] = useMessageSendMutation();

  // ── Typing state ──────────────────────────────────────────────────
  const [otherIsTyping, setOtherIsTyping] = useState(false);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTypingRef = useRef(false);

  // ── Listen for typing indicator ───────────────────────────────────
  useEffect(() => {
    const socket = getSocket();

    const onTyping = ({
      isTyping,
      conversationId: incomingId,
    }: {
      conversationId: string;
      userId: string;
      isTyping: boolean;
    }) => {
      // Only react to typing events for this conversation
      if (incomingId !== conversationId) return;
      setOtherIsTyping(isTyping);
    };

    socket.on('typing_indicator', onTyping);

    return () => {
      socket.off('typing_indicator', onTyping);

      // Stop own typing indicator when leaving screen
      if (isTypingRef.current) {
        isTypingRef.current = false;
        socket.emit('typing', { conversationId, isTyping: false });
      }

      // Clear debounce timer
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [conversationId]);

  // ── Auto scroll on new messages ───────────────────────────────────
  useEffect(() => {
    if (chatData?.messages?.length) {
      setTimeout(
        () => flatListRef.current?.scrollToEnd({ animated: true }),
        100,
      );
    }
  }, [chatData?.messages?.length]);

  if (chatError) {
    Toast.show({
      type: 'error',
      text1: 'Something went wrong while fetching chat',
    });
  }

  // ── Sender info ───────────────────────────────────────────────────
  const brand = chatData?.conversation?.brand;
  const talent = chatData?.conversation?.talent;

  const brandName = brand?.brandName ?? '';
  const brandAvatarUrl = brand?.brandLogoUrl ?? null;
  const brandInitials = getInitials(brandName);

  const talentName = talent?.fullName ?? '';
  const talentAvatarUrl = talent?.avatarUrl ?? null;
  const talentInitials = getInitials(talentName);

  const senderInfo: SenderInfo = useMemo(
    () => ({
      myRole: 'talent', // swap with your auth context when ready
      brandName,
      brandAvatarUrl,
      brandInitials,
      talentName,
      talentAvatarUrl,
      talentInitials,
    }),
    [
      brandName,
      brandAvatarUrl,
      brandInitials,
      talentName,
      talentAvatarUrl,
      talentInitials,
    ],
  );

  // ── Typing emission ───────────────────────────────────────────────
  const handleTyping = (text: string) => {
    const socket = getSocket();

    if (!isTypingRef.current) {
      isTypingRef.current = true;
      socket.emit('typing', { conversationId, isTyping: true });
    }

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      socket.emit('typing', { conversationId, isTyping: false });
    }, 2000);
  };

  // ── Send: socket first, REST fallback ─────────────────────────────
  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    Keyboard.dismiss();

    const socket = getSocket();

    if (socket.connected) {
      // Clear typing before sending
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      isTypingRef.current = false;
      socket.emit('typing', { conversationId, isTyping: false });

      socket.emit('send_message', { conversationId, text: trimmed });
      // Cache update handled automatically by socketMiddleware new_message listener
    } else {
      // REST fallback when socket is down
      try {
        await messageSend({ conversationId, text: trimmed }).unwrap();
      } catch {
        Toast.show({
          type: 'error',
          text1: 'Failed to send message. Please try again.',
        });
      }
    }
  }

  useEffect(() => {
    setActiveChatId(conversationId); // mark this chat as open

    return () => {
      setActiveChatId(null); // clear when leaving
    };
  }, [conversationId]);
  return (
    <KeyboardAvoidingView style={{ flex: 1 }}>
      <ScreenWrapper>
        <ChatHeader
          name={brandName}
          brandLogo={brandAvatarUrl}
          onMore={() => { }}
        />

        <View style={styles.body}>
          {chatLoading ? (
            <ChatSkeleton />
          ) : (
            <FlatList
              ref={flatListRef}
              data={chatData?.messages}
              keyExtractor={item => item.id}
              renderItem={({ item, index }) => (
                <MessageBox
                  item={item}
                  senderInfo={senderInfo}
                  prevItem={chatData?.messages[index - 1]}
                />
              )}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                otherIsTyping ? (
                  <View style={styles.typingWrapper}>
                    <Typing />
                  </View>
                ) : null
              }
            />
          )}
        </View>

        <KeyboardStickyView>
          <MessageInput
            onSend={handleSend}
            disabled={isSending}
            onChangeText={handleTyping}
          />
        </KeyboardStickyView>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: colors.lightBlue_5,
  },
  listContent: {
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(12),
  },
  typingWrapper: {
    paddingHorizontal: correctSize(16),
    paddingBottom: correctSize(8),
    alignSelf: 'flex-start',
  },
});
