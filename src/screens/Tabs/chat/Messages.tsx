import { View, Text, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import { colors } from '../../../utils/colors';
import MessagesHeader from '../../../components/chat/MessagesHeader';
import { Fonts } from '../../../assets/fonts';
import { correctSize } from '../../../utils';
import MessageListItem from '../../../components/chat/MessageListItem';
import PinnedMessageCard from '../../../components/chat/PinnedMessageCard';
import { useNavigation } from '@react-navigation/native';
import { NavProp } from '../../../navigation/navigationTypes';
import { stackRoutes } from '../../../navigation/screenIds';
import {
  useGetUnreadCountQuery,
  useMarkReadMutation,
  useMessagesInboxQuery,
} from '../../../services/messageApi';
import MessagesSkeleton from '../../../components/shimmers/MessagesSkeleton';
import AppText from '../../../components/common/AppText';
import { showToast } from '../../../utils/toast';

const Messages = () => {
  const navigation = useNavigation<NavProp>();
  const {
    data,
    isLoading: messagesLoading,
    error: messagesError,
  } = useMessagesInboxQuery(undefined);

  const [markRead] = useMarkReadMutation();

  const { data: unreadMessages } = useGetUnreadCountQuery(undefined);

  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = searchQuery.trim()
    ? data?.filter(item =>
        item?.brand?.brandName?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : data;

  if (messagesError) {
    showToast( 'error',
      'Failed to fetch messages.',
    );
  }

  function openChat(item: any) {
    navigation.navigate(stackRoutes.ChatScreen, {
      brand: item?.brand,
      conversationId: item?.id,
    });

    if (item?.unreadCount > 0) {
      markRead({ conversationId: item.id })
        .unwrap()
        .catch(error => {
          console.log('Failed to mark as read:', error);
        });
    }
  }

  const ListHeader = () => (
    <View>
      <AppText style={styles.title}>All Messages</AppText>
      <View style={styles.listContainerTop} />
    </View>
  );

  const ListFooter = () => <View style={styles.listContainerBottom} />;

  function MessageListItems({ item, index }: any) {
    return (
      <View
        style={[
          styles.item,
          index === 0 && styles.firstItem,
          index === (filteredData?.length ?? 0) - 1 && styles.lastItem,
        ]}
      >
        <MessageListItem
          item={item}
          onPress={() => {
            openChat(item);
          }}
        />
      </View>
    );
  }

  return (
    <ScreenWrapper backgroundColor={colors.lightBlue_5}>
      <MessagesHeader
        unread={unreadMessages?.unread || 0}
        onSearch={(query: string) => setSearchQuery(query)}
      />
      {messagesLoading ? (
        <MessagesSkeleton />
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={item => item.id.toString()}
          renderItem={MessageListItems}
          ListHeaderComponent={ListHeader}
          ListFooterComponent={ListFooter}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.body}
        />
      )}
    </ScreenWrapper>
  );
};

export default Messages;

const styles = StyleSheet.create({
  body: {
    padding: correctSize(16),
    paddingBottom: correctSize(50),
  },

  title: {
    color: colors.gray_3,
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 10,
    marginBottom: correctSize(12),
    textTransform: 'uppercase',
  },

  listContainerTop: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  listContainerBottom: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    height: correctSize(1),
  },

  item: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightBlue_5,
  },

  firstItem: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  lastItem: {
    borderBottomWidth: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
});