import { View, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';

const SkeletonBox = ({ style }: { style: any }) => (
  <View style={[styles.skeleton, style]} />
);

type BubbleSkeletonProps = {
  isMine?: boolean;
  showAvatar?: boolean;
  lines?: number;
  width?: number;
};

const ChatSkeleton = ({
  isMine = false,
  showAvatar = false,
  lines = 1,
  width = 140,
}: BubbleSkeletonProps) => {
  const avatarSlot = showAvatar ? (
    <SkeletonBox style={styles.avatar} />
  ) : (
    <View style={styles.avatarPlaceholder} />
  );

  return (
    <View style={[styles.row, isMine && styles.rowMine]}>
      {!isMine && <View style={styles.avatarContainer}>{avatarSlot}</View>}

      <View style={[styles.bubbleWrapper, isMine && styles.bubbleWrapperMine]}>
        <View style={[styles.bubble, isMine ? styles.bubbleMine : styles.bubbleOther]}>
          {Array.from({ length: lines }).map((_, i) => (
            <SkeletonBox
              key={i}
              style={[
                styles.textLine,
                { width: i === lines - 1 ? width * 0.7 : width },
                i > 0 && { marginTop: correctSize(6) },
              ]}
            />
          ))}
        </View>

        <View style={[styles.timeRow, isMine && styles.timeRowMine]}>
          {isMine && <SkeletonBox style={styles.tickSkeleton} />}
          <SkeletonBox style={styles.timeSkeleton} />
        </View>
      </View>

      {isMine && <View style={styles.avatarContainer}>{avatarSlot}</View>}
    </View>
  );
};

export const ChatScreenSkeleton = () => (
  <View style={styles.container}>
    <SkeletonBox style={styles.dateLabel} />

    <ChatSkeleton showAvatar width={120} />
    <ChatSkeleton isMine showAvatar width={160} />
    <ChatSkeleton lines={2} width={180} />
    <ChatSkeleton isMine width={100} />

    <SkeletonBox style={styles.dateLabel} />

    <ChatSkeleton showAvatar width={150} />
    <ChatSkeleton isMine showAvatar lines={2} width={190} />
  </View>
);

export default ChatSkeleton;

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 6,
  },
  container: {
    flex: 1,
    padding: correctSize(16),
  },
  dateLabel: {
    height: 10,
    width: correctSize(80),
    borderRadius: 6,
    alignSelf: 'center',
    marginVertical: correctSize(10),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: correctSize(6),
    gap: correctSize(8),
  },
  rowMine: {
    justifyContent: 'flex-end',
  },
  avatarContainer: {
    width: correctSize(28),
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  avatarPlaceholder: {
    width: correctSize(28),
    height: correctSize(28),
  },
  avatar: {
    width: correctSize(28),
    height: correctSize(28),
    borderRadius: correctSize(14),
  },
  bubbleWrapper: {
    maxWidth: '72%',
    alignItems: 'flex-start',
  },
  bubbleWrapperMine: {
    alignItems: 'flex-end',
  },
  bubble: {
    borderRadius: correctSize(18),
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(10),
  },
  bubbleOther: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: correctSize(4),
  },
  bubbleMine: {
    backgroundColor: colors.darkgray_1,
    borderBottomRightRadius: correctSize(4),
  },
  textLine: {
    height: 12,
    borderRadius: 6,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: correctSize(3),
    paddingHorizontal: correctSize(4),
  },
  timeRowMine: {
    justifyContent: 'flex-end',
  },
  tickSkeleton: {
    height: 8,
    width: correctSize(14),
    borderRadius: 4,
  },
  timeSkeleton: {
    height: 8,
    width: correctSize(30),
    borderRadius: 4,
  },
});