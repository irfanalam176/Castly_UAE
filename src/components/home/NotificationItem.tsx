import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import CrossIcon from '../vectorIcons/CrossIcon';
import AppText from '../common/AppText';

type Notification = {
  id: string;
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  description: string;
  time: string;
  isUnread?: boolean;
};
const NotificationItem = ({
  item,
  onDismiss,
  onRead
}: {
  item: Notification;
  onDismiss: (id: string) => void;
  onRead: (id: string) => void;
}) => (
  <TouchableOpacity
    style={[
      itemStyles.container,
      { backgroundColor: item.isUnread ? colors.lightYellow4 : colors.white },
    ]}
    onPress={() => onRead(item.id)}
  >
    {item.isUnread && (
      <View style={[itemStyles.accent, { backgroundColor: colors.primary }]} />
    )}

    <View style={[itemStyles.iconBox, { backgroundColor: item.iconBg }]}>
      {item.icon}
    </View>

    <View style={itemStyles.content}>
      <AppText style={itemStyles.title}>{item.title}</AppText>
      <AppText style={itemStyles.description}>{item.description}</AppText>
      <AppText style={itemStyles.time}>{item.time}</AppText>
    </View>

    <TouchableOpacity
      style={itemStyles.dismissBtn}
      onPress={() => onDismiss(item.id)}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <CrossIcon fillColor={colors.gray_3} width={10} height={10} />
    </TouchableOpacity>
  </TouchableOpacity>
);
export default NotificationItem;

const itemStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: correctSize(14),
    paddingHorizontal: correctSize(20),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
    gap: correctSize(12),
    position: 'relative',
  },
  accent: {
    position: 'absolute',
    left: 0,
    top: correctSize(14),
    bottom: correctSize(14),
    width: 3,
    borderRadius: 2,
  },
  iconBox: {
    width: correctSize(40),
    height: correctSize(40),
    borderRadius: correctSize(12),
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconText: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    gap: correctSize(3),
  },
  title: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(18),
  },
  description: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    lineHeight: correctSize(17),
  },
  time: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(2),
  },
  dismissBtn: {
    width: correctSize(24),
    height: correctSize(24),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 99,
    backgroundColor: colors.white_1,
    flexShrink: 0,
  },
});
