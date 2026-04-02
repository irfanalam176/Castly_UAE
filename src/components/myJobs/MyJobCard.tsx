import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import CalendarIcon from '../../assets/svg/Home/CalendarIcon';
import MapPin from '../../assets/svg/common/MapPin';
import Badge from '../common/Badge';
import DotIcon from '../../assets/svg/common/DotIcon';
import { correctSize } from '../../utils';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import FlashIconFill from '../../assets/svg/Profile/FlashIconFill';
import ShieldIcon from '../../assets/svg/common/ShieldIcon';

type JobStatus = 'Applied' | 'Shortlisted' | 'Booked' | 'Done' | 'Passed' | 'All';

interface MyJobCardProps {
  status?: JobStatus;
}

const statusConfig: Record<
  string,
  {
    dotColor: string;
    textColor: string;
    badgeBg: string;
    label: string;
  }
> = {
  Shortlisted: {
    dotColor: colors.orange_3,
    textColor: colors.orange_4,
    badgeBg: colors.yellow_4,
    label: 'Shortlisted ⭐',
  },
  Booked: {
    dotColor: colors.darkGreen3,
    textColor: colors.green_5,
    badgeBg: colors.green_1,
    label: 'Booked ✓',
  },
  Applied: {
    dotColor: colors.blue_1,
    textColor: colors.blue_7,
    badgeBg: colors.lightBlue_7,
    label: 'Applied',
  },
  Done: {
    dotColor: colors.blue_1,
    textColor: colors.blue_7,
    badgeBg: colors.lightBlue_7,
    label: 'Completed',
  },
  Passed: {
    dotColor: colors.gray_3,
    textColor: colors.gray_3,
    badgeBg: colors.gray,
    label: 'Not Selected',
  },
  All: {
    dotColor: colors.blue_1,
    textColor: colors.blue_7,
    badgeBg: colors.lightBlue_7,
    label: 'Applied',
  },
};

const MyJobCard = ({ status = 'Applied' }: MyJobCardProps) => {
  const config = statusConfig[status] ?? statusConfig.Applied;

  const isShortlisted = status === 'Shortlisted';
  const isBooked = status === 'Booked';
  const showBanner = isShortlisted || isBooked;

  const bannerBg = isBooked ? colors.green_1 : colors.yellow_4;
  const bannerTextColor = isBooked ? colors.green_5 : colors.darkBrown_2;
  const bannerMessage = isBooked
    ? 'Your booking is confirmed! Funds are securely locked.'
    : "You've been shortlisted! Check your messages to proceed.";

  const borderColor = isBooked
    ? colors.green_5
    : isShortlisted
    ? colors.primary
    : colors.gray_3;

  return (
    <TouchableOpacity activeOpacity={0.7} style={[styles.card, { borderTopColor: borderColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.initial}>N</Text>
        <View style={styles.jobInfo}>
          <Text style={styles.title}>Fashion Model — Winter Collection '25</Text>
          <Text style={styles.brand}>Nike Middle East</Text>
        </View>
        <View>
          <Badge
            leftIcon={
              <DotIcon width={6} height={6} color={config.dotColor} />
            }
            title={config.label}
            containerStyle={[styles.badge, { backgroundColor: config.badgeBg }]}
            textStyle={[styles.badgeText, { color: config.textColor }]}
          />
        </View>
      </View>

      {/* Date & Location */}
      <View style={styles.jobTime}>
        <View style={styles.row}>
          <CalendarIcon />
          <Text style={styles.infoText}>Dec 18–20, 2024</Text>
        </View>
        <View style={styles.row}>
          <MapPin />
          <Text style={styles.infoText}>Dubai Mall Fashion Studio</Text>
        </View>
      </View>

      {/* Middle Row: badges + amount */}
      <View style={styles.middleRow}>
        <View style={styles.badgeRow}>
          <Badge
            title="⚡ 98%"
            containerStyle={styles.matchBadge}
            textStyle={styles.matchBadgeText}
          />
          {isBooked && (
            <Badge
              title="Funds Locked 🔒"
              containerStyle={[styles.matchBadge, styles.bookedBadge]}
              textStyle={[styles.matchBadgeText, styles.bookedBadgeText]}
              leftIcon={
                <ShieldIcon width={8} height={8} color={colors.green_5} />
              }
            />
          )}
        </View>

        <View>
          <Text style={styles.amount}>AED 6,750</Text>
          <Text style={styles.smText}>net pay</Text>
        </View>
      </View>

      {/* Banner — only for Shortlisted & Booked */}
      {showBanner && (
        <View style={[styles.banner, { backgroundColor: bannerBg }]}>
          <FlashIconFill />
          <Text style={[styles.bannerText, { color: bannerTextColor }]}>
            {bannerMessage}
          </Text>
        </View>
      )}

      <Text style={styles.smText}>Applied Dec 11, 2024 · Updated 2 hours ago</Text>
    </TouchableOpacity>
  );
};

export default MyJobCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    backgroundColor: colors.white,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    padding: correctSize(16),
    borderTopWidth: correctSize(4),
    borderTopColor: colors.primary,
  },
  header: {
    flexDirection: 'row',
  },
  jobInfo: {
    flex: 1,
  },
  initial: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 12,
    fontFamily: Fonts.Inter_Bold,
    color: colors.white,
    backgroundColor: colors.darkgray_1,
    marginRight: correctSize(8),
  },
  title: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 13,
    color: colors.darkgray_1,
    lineHeight: correctSize(20),
  },
  brand: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  jobTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(10),
    marginTop: correctSize(12),
    marginBottom: correctSize(18),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
  },
  infoText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
  },
  badge: {
    paddingVertical: correctSize(7),
    paddingHorizontal: correctSize(12),
  },
  badgeText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_SemiBold,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: correctSize(6),
  },
  matchBadge: {
    backgroundColor: colors.yellow_4,
  },
  bookedBadge: {
    backgroundColor: colors.green_1,
  },
  matchBadgeText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.orange_4,
  },
  bookedBadgeText: {
    color: colors.green_5,
  },
  amount: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(20),
  },
  smText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  middleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    borderRadius: 14,
    padding: correctSize(12),
    marginTop: correctSize(20),
    marginBottom: correctSize(10),
  },
  bannerText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Medium,
    lineHeight: correctSize(16.5),
    flex: 1,
  },
});