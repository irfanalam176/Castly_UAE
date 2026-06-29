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

import { View, StyleSheet, FlatList, Keyboard, KeyboardAvoidingView, Alert, TouchableOpacity } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import ChatHeader from '../../../components/chat/ChatHeader';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import MessageBox, { SenderInfo } from '../../../components/chat/MessageBox';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import MessageInput from '../../../components/chat/MessageInput';
import Typing from '../../../components/chat/Typing';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  useBlockBrandMutation,
  useGetBlockedBrandsQuery,
  useGetChatQuery,
  useMessageSendMutation,
  useUnblockBrandMutation,
} from '../../../services/messageApi';
import ChatSkeleton from '../../../components/shimmers/ChatSkeleton';
import { getSocket } from '../../../services/socket';
import { setActiveChatId } from '../../../redux/stores/socketMiddleware';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { showToast } from '../../../utils/toast';
import { stackRoutes } from '../../../navigation/screenIds';
import AppText from '../../../components/common/AppText';
import { Fonts } from '../../../assets/fonts';

const getInitials = (name: string) =>
  name
    ?.split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?';

const ChatScreen = () => {
  const Route = useRoute<any>();
  const navigation = useNavigation();
  const { conversationId } = Route.params;
  const flatListRef = useRef<FlatList>(null);

  const {
    data: chatData,
    isLoading: chatLoading,
    error: chatError,
  } = useGetChatQuery({ conversationId });

  const [messageSend, { isLoading: isSending }] = useMessageSendMutation();
  const [blockBrand] = useBlockBrandMutation();
  const [unblockBrand] = useUnblockBrandMutation();
  const {data: blockedBrands, refetch: refetchBlockedBrands } = useGetBlockedBrandsQuery({})

  // ── Typing state ──────────────────────────────────────────────────
  const [otherIsTyping, setOtherIsTyping] = useState(false);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isBlocked, setIsBlocked] = useState(false);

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
    showToast('error',
      'Something went wrong while fetching chat',
    );
  }

  // ── Sender info ───────────────────────────────────────────────────
  const brand = chatData?.conversation?.brand;
  const talent = chatData?.conversation?.talent;

  const brandId = brand?.id ?? ''
  const brandName = brand?.brandName ?? '';
  const brandAvatarUrl = brand?.brandLogoUrl ?? null;
  const brandInitials = getInitials(brandName);

  const talentName = talent?.fullName ?? '';
  const talentAvatarUrl = talent?.avatarUrl ?? null;
  const talentInitials = getInitials(talentName);

    useEffect(() => {
    if (brandId && blockedBrands) {
      const isBrandBlocked = blockedBrands.some(
        (blockedItem: any) => blockedItem.brand?.id === brandId || blockedItem.brand?.id === brandId
      );
      setIsBlocked(isBrandBlocked);
    }
  }, [blockedBrands, brandId]);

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
        showToast('error',
          'Failed to send message. Please try again.',
        );
      }
    }
  }

  useEffect(() => {
    setActiveChatId(conversationId); // mark this chat as open

    return () => {
      setActiveChatId(null); // clear when leaving
    };
  }, [conversationId]);

  const handleMenuPress = ({ nativeEvent }: { nativeEvent: { event: string } }) => {
    if (nativeEvent.event === 'block') {
      if (isBlocked) {
      handleUnblockUser();
    } else {
      handleBlockUser();
    }
    }
  };
  const handleBlockUser = async () => {
    Alert.alert(
      'Block Brand',
      `Are you sure you want to block ${brandName}? You won't be able to message them anymore.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Block',
          style: 'destructive',
          onPress: async () => {
            try {
              // Call the block API
              const response = await blockBrand({
                blockedUserId: brandId,
              }).unwrap();

              if (response) {
                setIsBlocked(true);
                showToast('success', 'Brand has been blocked successfully');

                  navigation.reset({
                    index: 0,
                    routes: [{ name: stackRoutes.TabNavigator as never }],
                  });
              } else {
                showToast('error', response.message || 'Failed to block brand');
              }
            } catch (error: any) {
              console.error('Block error:', error);
              showToast('error', error?.data?.message || 'Something went wrong. Please try again.');
            }
          },
        },
      ],
    );
  };

  const handleUnblockUser = async () => {
    Alert.alert(
      'Unblock Brand',
      `Are you sure you want to unblock ${brandName}? You will be able to message them again.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Unblock',
          style: 'default',
          onPress: async () => {
            try {
              const response = await unblockBrand({
                blockedUserId: brandId,
              }).unwrap();

              if (response) {
                setIsBlocked(false);
                refetchBlockedBrands()
                showToast('success', 'Brand has been unblocked successfully');
              } else {
                showToast('error', response?.message || 'Failed to unblock brand');
              }
            } catch (error: any) {
              console.error('Unblock error:', error);
              showToast('error', error?.data?.message || 'Something went wrong. Please try again.');
            }
          },
        },
      ],
    );
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1 }}>
      <ScreenWrapper>
        <ChatHeader
          name={brandName}
          brandLogo={brandAvatarUrl}
          onMore={handleMenuPress}
          isBlocked={isBlocked}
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
           {isBlocked ? (
          <View style={styles.blockedInputContainer}>
            <AppText style={styles.blockedMessage}>
              You've blocked this brand.
            </AppText>
          </View>
        ) : (
          <MessageInput
            onSend={handleSend}
            disabled={isSending}
            onChangeText={handleTyping}
          />
        )}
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
  blockedInputContainer: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.white_1,
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(12),
  },
  blockedMessage: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.red,
    textAlign: 'center',
    marginTop: correctSize(8),
  },
});
