import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { formatTime } from '../../utils/formatTime';
import FastImage from 'react-native-fast-image';
import { imageUrlFormate } from '../../utils/imageUrlFormate';
import CheckIcon from '../../assets/svg/applications/CheckIcon';
import { getChatDateLable } from '../../utils/getChatDateLable';
import { useRelativeTime } from '../../utils/useRelativeTime';
import AppText from '../common/AppText';

// ─── Types ───────────────────────────────────────────────────────────────────
 
type Message = {
  id: string;
  text: string;
  senderRole: 'brand' | 'talent';
  read: boolean;
  createdAt: string;
};

export type SenderInfo = {
  myRole: 'brand' | 'talent';
  brandName: string;
  brandAvatarUrl: string | null;
  brandInitials: string;
  talentName: string;
  talentAvatarUrl: string | null;
  talentInitials: string;
};

type Props = {
  item: Message;
  prevItem?: Message; // ADD — previous message to compare time
  senderInfo: SenderInfo;
};

const shouldShowDateLabel = (current: Message, prev?: Message): boolean => {
  if (!prev) return true; // always show above first message

  const currentDate = new Date(current.createdAt);
  const prevDate = new Date(prev.createdAt);

  return (
    currentDate.getDate() !== prevDate.getDate() ||
    currentDate.getMonth() !== prevDate.getMonth() ||
    currentDate.getFullYear() !== prevDate.getFullYear()
  );
};


const TimeLabel = ({ createdAt }: { createdAt: string }) => {
  const time = useRelativeTime(createdAt);
  return <AppText style={styles.time}>{time}</AppText>;
};

const DateLabel = ({ createdAt }: { createdAt: string }) => {
  const label = useRelativeTime(createdAt, 3600000); // re-check every hour
  return <AppText style={styles.dateLabel}>{getChatDateLable(createdAt)}</AppText>;
};

// ─── Avatar ───────────────────────────────────────────────────────────────────

const Avatar = ({
  avatarUrl,
  initials,
  isMine,
}: {
  avatarUrl: string | null;
  initials: string;
  isMine: boolean;
}) => {
  if (avatarUrl) {
    return (
      <FastImage
        source={{ uri: imageUrlFormate(avatarUrl) }}
        style={styles.avatarImage}
      />
    );
  }
  return (
    <View style={[styles.avatar, isMine && styles.avatarMine]}>
      <AppText style={styles.avatarText}>{initials}</AppText>
    </View>
  );
};

// ─── MessageBox ───────────────────────────────────────────────────────────────

const MessageBox = ({ item, prevItem, senderInfo }: Props) => {
  const {
    myRole,
    brandAvatarUrl,
    brandInitials,
    talentAvatarUrl,
    talentInitials,
  } = senderInfo;

  const isMine = item.senderRole === myRole;

  const senderAvatarUrl =
    item.senderRole === 'brand' ? brandAvatarUrl : talentAvatarUrl;
  const senderInitials =
    item.senderRole === 'brand' ? brandInitials : talentInitials;

  const showDateLabel = shouldShowDateLabel(item, prevItem);

  return (
    <View>
     {showDateLabel && <DateLabel createdAt={item.createdAt} />}

      <View style={[styles.row, isMine && styles.rowMine]}>
        {!isMine && (
          <View style={styles.avatarContainer}>
            <Avatar
              avatarUrl={senderAvatarUrl}
              initials={senderInitials}
              isMine={false}
            />
          </View>
        )}
 
        <View
          style={[styles.bubbleWrapper, isMine && styles.bubbleWrapperMine]}
        >
          <View
            style={[
              styles.bubble,
              isMine ? styles.bubbleMine : styles.bubbleOther,
            ]}
          >
            <AppText
              style={[styles.messageText, isMine && styles.messageTextMine]}
            >
              {item.text}
            </AppText>
          </View>

          <View style={[styles.timeRow, isMine && styles.timeRowMine]}>
            {isMine && (
              <View style={styles.check}>
                <CheckIcon color={item?.read ? colors.blue : colors.gray_3} />
                {item?.read && <CheckIcon color={colors.blue} />}
              </View>
            )}
            <TimeLabel createdAt={item.createdAt} />
          </View>
        </View>

        {isMine && (
          <View style={styles.avatarContainer}>
            <Avatar
              avatarUrl={senderAvatarUrl}
              initials={senderInitials}
              isMine={true}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default React.memo(MessageBox);

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  dateLabel: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    textAlign: 'center',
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
  avatar: {
    width: correctSize(28),
    height: correctSize(28),
    borderRadius: 99,
    backgroundColor: colors.darkgray_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarMine: {
    backgroundColor: colors.gray_3,
  },
  avatarImage: {
    width: correctSize(28),
    height: correctSize(28),
    borderRadius: 99,
  },
  avatarText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Bold,
    color: colors.white,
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
  messageText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
    lineHeight: correctSize(20),
  },
  messageTextMine: {
    color: colors.white,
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
  check: {
    flexDirection: 'row',
  },
  time: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
});
