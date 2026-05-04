import { View, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';

const SkeletonBox = ({ style }: { style: any }) => (
  <View style={[styles.skeleton, style]} />
);

const PinnedCardSkeleton = () => (
  <View style={styles.pinnedCard}>
    <SkeletonBox style={styles.pinnedAvatar} />
    <SkeletonBox style={{ height: 12, width: '70%', borderRadius: 6 }} />
    <SkeletonBox style={{ height: 10, width: '90%', borderRadius: 6 }} />
  </View>
);

const MessageItemSkeleton = ({ isFirst, isLast }: { isFirst?: boolean; isLast?: boolean }) => (
  <View
    style={[
      styles.messageItem,
      isFirst && styles.firstItem,
      isLast && styles.lastItem,
    ]}
  >
    <SkeletonBox style={styles.avatar} />
    <View style={styles.content}>
      <View style={styles.row}>
        <SkeletonBox style={{ height: 12, width: correctSize(110), borderRadius: 6 }} />
        <SkeletonBox style={{ height: 10, width: correctSize(24), borderRadius: 4 }} />
      </View>
      <SkeletonBox style={{ height: 10, width: '75%', borderRadius: 6 }} />
    </View>
  </View>
);

const MessagesSkeleton = () => {
  return (
    <View style={styles.body}>
      <SkeletonBox style={styles.sectionLabel} />
      <View style={styles.pinnedRow}>
        <PinnedCardSkeleton />
        <PinnedCardSkeleton />
      </View>

      <SkeletonBox style={styles.sectionLabel} />
      <MessageItemSkeleton isFirst />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton />
      <MessageItemSkeleton isLast />
    </View>
  );
};

export default MessagesSkeleton;

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.lightBlue_5,
  },
  body: {
    padding: correctSize(16),
  },
  sectionLabel: {
    height: 10,
    width: correctSize(60),
    borderRadius: 6,
    marginBottom: correctSize(12),
  },
  pinnedRow: {
    flexDirection: 'row',
    gap: correctSize(12),
    marginBottom: correctSize(20),
  },
  pinnedCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: correctSize(14),
    gap: correctSize(8),
  },
  pinnedAvatar: {
    width: correctSize(40),
    height: correctSize(40),
    borderRadius: correctSize(20),
  },
  messageItem: {
    backgroundColor: colors.white,
    padding: correctSize(14),
    paddingHorizontal: correctSize(16),
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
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
  avatar: {
    width: correctSize(48),
    height: correctSize(48),
    borderRadius: correctSize(24),
  },
  content: {
    flex: 1,
    gap: correctSize(8),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: correctSize(8),
  },
});