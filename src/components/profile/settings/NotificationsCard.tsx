import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import { correctSize } from '../../../utils';
import CustomSwitch from '../../common/CustomSwitch';
import AppText from '../../common/AppText';

type NotifKeys =
  | 'applicationUpdates'
  | 'newJobMatches'
  | 'messagesFromBrands'
  | 'escrowUpdates'
  | 'weeklyOpportunities';

type Props = {
  initialValues: Record<NotifKeys, boolean>;
  onToggle: (key: NotifKeys, value: boolean) => void;
};

const data: { key: NotifKeys; title: string; desc: string }[] = [
  {
    key: 'applicationUpdates',
    title: 'Application Updates',
    desc: 'Shortlisted, booked, rejected alerts',
  },
  {
    key: 'newJobMatches',
    title: 'New Job Matches',
    desc: 'When jobs match your 90%+ criteria',
  },
  {
    key: 'messagesFromBrands',
    title: 'Messages from Brands',
    desc: 'Incoming brand messages',
  },
  {
    key: 'escrowUpdates',
    title: 'Escrow Updates',
    desc: 'Payment deposited, released',
  },
  {
    key: 'weeklyOpportunities',
    title: 'Weekly Opportunities',
    desc: 'Summary of new matching jobs',
  },
];

const NotificationsCard: React.FC<Props> = ({ initialValues, onToggle }) => {
  const [settings, setSettings] = useState(initialValues);

  const toggle = (key: NotifKeys) => {
    const next = !settings[key];
    setSettings(prev => ({ ...prev, [key]: next }));
    onToggle(key, next);
  };

  return (
    <View style={styles.container}>
      <AppText style={styles.title}>Notifications</AppText>
      {data.map((item, index) => (
        <View
          key={item.key}
          style={[styles.row, index === data.length - 1 && styles.lastRow]}
        >
          <View>
            <AppText style={styles.heading}>{item.title}</AppText>
            <AppText style={styles.description}>{item.desc}</AppText>
          </View>
          <CustomSwitch
            value={settings[item.key]}
            onValueChange={() => toggle(item.key)}
          />
        </View>
      ))}
    </View>
  );
};

export default NotificationsCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 0.7,
    borderColor: colors.white_1,
    backgroundColor: colors.white,
    padding: correctSize(16),
    marginBottom: correctSize(16),
  },
  title: {
    fontSize: 10,
    fontFamily: Fonts.Inter_SemiBold,
    textTransform: 'uppercase',
    color: colors.gray_3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: correctSize(12),
    borderBottomWidth: 0.7,
    borderBottomColor: colors.lightBlue_5,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  heading: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray,
    lineHeight: correctSize(20),
  },
  description: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
});
