import { View, StyleSheet, FlatList, Keyboard } from 'react-native';
import React, { useMemo } from 'react';
import ChatHeader from '../../../components/chat/ChatHeader';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import MessageBox, { SenderInfo } from '../../../components/chat/MessageBox';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import MessageInput from '../../../components/chat/MessageInput';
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

  const {
    data: chatData,
    isLoading: chatLoading,
    error: chatError,
  } = useGetChatQuery({ conversationId });

  
  const [messageSend, { isLoading: isSending }] = useMessageSendMutation();

  if (chatError) {
    Toast.show({
      type: 'error',
      text1: 'Something went wrong while fetching chat',
    });
  }

  const brand = chatData?.conversation?.brand;
  const talent = chatData?.conversation?.talent;

  const brandName = brand?.brandName ?? '';
  const brandAvatarUrl = brand?.brandLogoUrl ?? null;
  const brandInitials = getInitials(brandName);

  const talentName = talent?.fullName ?? '';
  const talentAvatarUrl = talent?.avatarUrl ?? null;
  const talentInitials = getInitials(talentName);

  // ── Built once, passed as a single prop to every MessageBox ──────────────
  const senderInfo: SenderInfo = useMemo(
    () => ({
      myRole: 'talent', // swap with auth context when ready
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

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    Keyboard.dismiss();

    try {
      await messageSend({
        conversationId,
        text: trimmed,
      }).unwrap();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Failed to send message. Please try again.',
      });
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }}>
      <ScreenWrapper>
        <ChatHeader
          name={brandName}
          brandLogo={brandAvatarUrl}
          onMore={() => {}}
        />

        <View style={styles.body}>
          {chatLoading ? (
            <ChatSkeleton />
          ) : (
            <FlatList
              data={chatData?.messages}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <MessageBox item={item} senderInfo={senderInfo} />
              )}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        <KeyboardStickyView>
          <MessageInput onSend={handleSend} disabled={isSending} />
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
});
