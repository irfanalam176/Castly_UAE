// PrivacyData.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import CustomSwitch from '../../../common/CustomSwitch';
import CheveronRight from '../../../../assets/svg/kyc/CheveronRight';
import DownloadIcon from '../../../../assets/svg/chat/DownloadIcon';
import AppText from '../../../common/AppText';
import { showToast } from '../../../../utils/toast';

type PrivacySetting = {
  key: string;
  label: string;
  description: string;
};

const PRIVACY_SETTINGS: PrivacySetting[] = [
  {
    key: 'marketingEmails',
    label: 'Marketing Emails',
    description: 'Promotions, tips and new features',
  },
  {
    key: 'usageAnalytics',
    label: 'Usage Analytics',
    description: 'Help Castly improve the app',
  },
  {
    key: 'profileDiscoverable',
    label: 'Profile Discoverable',
    description: 'Brands can find you via search',
  },
];

const PrivacyData = () => {
  const [settings, setSettings] = useState({
    marketingEmails: true,
    usageAnalytics: true,
    profileDiscoverable: true,
  });

  const toggleSwitch = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  return (
    <View style={styles.wrapper}>
      {/* Toggles Card */}
      <View style={styles.card}>
        {PRIVACY_SETTINGS.map((item, index) => {
          const isLast = index === PRIVACY_SETTINGS.length - 1;
          return (
            <View key={item.key}>
              <View style={styles.row}>
                <View style={styles.rowInfo}>
                  <AppText style={styles.rowLabel}>{item.label}</AppText>
                  <AppText style={styles.rowSub}>{item.description}</AppText>
                </View>
                <CustomSwitch
                  value={settings[item.key as keyof typeof settings]}
                  onValueChange={() => toggleSwitch(item.key)}
                />
              </View>
              {!isLast && <View style={styles.divider} />}
            </View>
          );
        })}
      </View>

      {/* Download My Data */}
      <TouchableOpacity
        style={styles.actionRow}
        activeOpacity={0.7}
        onPress={() => {
          showToast(
            'info',
            'This service will be available soon'
          )
        }}
      >
        <View style={styles.actionIconBox}>
          <DownloadIcon />
        </View>
        <View style={styles.actionInfo}>
          <AppText style={styles.actionLabel}>Download My Data</AppText>
          <AppText style={styles.actionSub}>Export all your Castly data as JSON</AppText>
        </View>
        <CheveronRight />
      </TouchableOpacity>
    </View>
  );
};

export default PrivacyData;

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(14),
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    borderWidth: 1,
    borderColor: colors.white_1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(14),
    gap: correctSize(12),
  },
  rowInfo: { flex: 1, gap: correctSize(3) },
  rowLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  rowSub: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  divider: {
    height: 1,
    backgroundColor: colors.white_1,
    marginHorizontal: correctSize(16),
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(14),
    gap: correctSize(12),
    borderRadius: correctSize(16),
    backgroundColor: colors.white_1
  },
  deleteCard: {
    backgroundColor: colors.light_red,
  },
  actionIconBox: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: correctSize(14),
    backgroundColor: colors.gray_13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIconBoxDanger: {
    backgroundColor: colors.light_red3,
  },
  actionIcon: {
    fontSize: 16,
  },
  actionInfo: { flex: 1, gap: correctSize(3) },
  actionLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  actionSub: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  chevron: {
    fontSize: 20,
    color: colors.gray_3,
  },
  dangerText: {
    color: colors.red,
  },
});