import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import CrossDownArrowIcon from '../../assets/svg/payments/CrossDownArrowIcon';
import AppText from '../common/AppText';

type RecentPayment = {
  id: string;
  talentId: string;
  brandId: string | null;
  type: string;
  status: string;
  amountAed: number;
  description: string;
  reference: string;
  metadata: {
    netAmount?: number;
    grossAmount?: number;
    applicationId?: string;
    jobTitle?: string;
    talentNetPay?: number;
    jobId?: string;
  };
  createdAt: string;
  updatedAt: string;
};

type Props = {
  item?: RecentPayment[];
};

const LatestPayoutCard = ({ item }: Props) => {
  const latestPayout = item?.find(p => p.type === 'ESCROW_RELEASE' && p.status === 'COMPLETED');

  if (!latestPayout) return null;

  const netAmount = latestPayout.metadata?.netAmount ?? latestPayout.amountAed;
  const grossAmount = latestPayout.metadata?.grossAmount ?? latestPayout.amountAed;
  const fee = grossAmount - netAmount;
  const feePercent = grossAmount > 0 ? Math.round((fee / grossAmount) * 100) : 0;

  const jobTitleMatch = latestPayout.description.match(/"([^"]+)"/);
  const jobTitle = jobTitleMatch ? jobTitleMatch[1] : 'Job Payout';

  const brandMatch = latestPayout.description.match(/booked by (.+?)\./);
  const brandName = brandMatch ? brandMatch[1] : '';

  const formattedDate = new Date(latestPayout.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const maskedAccount = latestPayout.reference.slice(-4);

  return (
    <View style={styles.container}>
      <AppText style={styles.heading}>Latest Payout</AppText>

      <View style={styles.row}>
        {/* Icon */}
        <View style={styles.iconBox}>
          <CrossDownArrowIcon />
        </View>

        {/* Job Info */}
        <View style={styles.info}>
          <AppText style={styles.jobTitle}>{jobTitle}</AppText>
          <AppText style={styles.meta}>
            {brandName} · {formattedDate}
          </AppText>
          <AppText style={styles.meta}>Paid to ···· {maskedAccount}</AppText>
        </View>

        {/* Amount */}
        <View style={styles.amountContainer}>
          <AppText style={styles.amount}>+AED {netAmount.toLocaleString()}</AppText>
          <AppText style={styles.feeLabel}>after {feePercent}% fee</AppText>
        </View>
      </View>
    </View>
  );
};

export default LatestPayoutCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    paddingVertical: correctSize(16),
    marginTop: correctSize(16),
  },
  heading: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: correctSize(16),
    borderBottomWidth: 1,
    borderBottomColor: colors.lightBlue_5,
    paddingBottom: correctSize(14),
    paddingHorizontal: correctSize(16),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(12),
    paddingHorizontal: correctSize(16),
  },
  iconBox: {
    width: correctSize(48),
    height: correctSize(48),
    borderRadius: correctSize(10),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.green_1,
  },
  info: {
    flex: 1,
    gap: correctSize(3),
  },
  jobTitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(20),
  },
  meta: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Bold,
    color: colors.green_5,
  },
  feeLabel: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(2),
  },
});