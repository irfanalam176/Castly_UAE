import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import FastImage from 'react-native-fast-image';
import { imageUrlFormate } from '../../utils/imageUrlFormate';
import { formatTime } from '../../utils/formatTime';
import AppText from '../common/AppText';

export interface MessageListItemProps {
  item?: any;
  onPress?: () => void;
}
const MessageListItem = ({ item, onPress }: MessageListItemProps) => {

  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.container}
      onPress={onPress}
    >
      <View style={styles.initialContainer}>
        {item?.unreadCount > 0 && (
          <AppText style={styles.unread}>{item?.unreadCount}</AppText>
        )}
        {item?.brand.brandLogoUrl ? (
          <FastImage
            source={{ uri: imageUrlFormate(item?.brand.brandLogoUrl) }}
            resizeMode={FastImage.resizeMode.cover}
            style={styles.brandLogo}
          />
        ) : (
          <AppText style={styles.initial}>{item?.brand?.brandName.trim()[0]}</AppText>
        )}
        {item?.online && <AppText style={styles.status}>{item?.online}</AppText>}
      </View>

      <View style={styles.rightContainer}>
        <View style={styles.row}>
          <AppText style={styles.name}>{item?.brand?.brandName}</AppText>
          <AppText style={styles.time}>{formatTime(item?.updatedAt)}</AppText>
        </View>
        <AppText style={styles.lastMessage} ellipsizeMode="tail" numberOfLines={1}>
          {item?.messages.length == 0
            ? 'No Conversation Yet'
            : item?.messages[item?.messages.length-1].text}
        </AppText>
      </View>
    </TouchableOpacity>
  );
};

export default MessageListItem;
const styles = StyleSheet.create({
  container: {
    padding: correctSize(16),
    flexDirection: 'row',
    alignItems: 'center',
  },
  initialContainer: {
    width: correctSize(44),
    height: correctSize(44),
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.darkgray_1,
    marginRight: correctSize(12),
    position: 'relative',
  },
  brandLogo: {
    width: correctSize(44),
    height: correctSize(44),
    borderRadius: 14,
  },
  initial: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.primary,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    color: colors.darkgray,
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    lineHeight: correctSize(21),
  },
  time: {
    color: colors.gray_3,
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
  },
  lastMessage: {
    color: colors.gray_4,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    flex: 1,
  },
  unread: {
    width: correctSize(20),
    height: correctSize(20),
    borderRadius: 100,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 9,
    fontFamily: Fonts.Inter_Bold,
    color: colors.white,
    backgroundColor: colors.red,
    position: 'absolute',
    right: correctSize(-7),
    top: correctSize(-7),
    zIndex:99
  },
  status: {
    width: correctSize(12),
    height: correctSize(12),
    borderRadius: 100,
    backgroundColor: colors.darkGreen3,
    position: 'absolute',
    right: correctSize(-4),
    bottom: correctSize(-4),
    borderColor: colors.white,
    borderWidth: 1,
  },
  rightContainer: {
    flex: 1,
  },
});
