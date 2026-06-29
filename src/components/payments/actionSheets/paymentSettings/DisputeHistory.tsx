// DisputeHistory.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import InfoIcon from '../../../../assets/svg/common/InfoIcon';
import AppText from '../../../common/AppText';

type DisputeStatus = 'resolved' | 'pending' | 'rejected';

type Dispute = {
  id: string;
  jobTitle: string;
  brandName: string;
  date: string;
  reason: string;
  outcome: string;
  status: DisputeStatus;
};

const DISPUTES: Dispute[] = [
  {
    id: '1',
    jobTitle: 'Mango SS24 Campaign',
    brandName: 'Mango UAE',
    date: 'Oct 2024',
    reason: 'Late payment',
    outcome: 'Resolved — paid',
    status: 'resolved',
  },
]

const STATUS_CONFIG: Record<DisputeStatus, { label: string; color: string }> = {
  resolved: { label: '✓ Resolved', color: colors.green_5 },
  pending: { label: '⏳ Pending', color: colors.orange_4 },
  rejected: { label: '✕ Rejected', color: colors.red },
}

const DisputeHistory = () => {
  return (
    <View style={styles.wrapper}>
      {/* Dispute Cards */}
      {DISPUTES.map((dispute) => {
        const statusConfig = STATUS_CONFIG[dispute.status]
        return (
          <View key={dispute.id} style={styles.card}>
            {/* Card Header */}
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <AppText style={styles.jobTitle}>{dispute.jobTitle}</AppText>
                <AppText style={styles.meta}>
                  {dispute.brandName} · {dispute.date}
                </AppText>
              </View>
              <AppText style={[styles.statusBadge, { color: statusConfig.color }]}>
                {statusConfig.label}
              </AppText>
            </View>


            {/* Details */}
            <View style={styles.detailsCard}>
              <View style={styles.detailRow}>
                <AppText style={styles.detailLabel}>Reason</AppText>
                <AppText style={styles.detailValue}>{dispute.reason}</AppText>
              </View>
              <View style={styles.detailRow}>
                <AppText style={styles.detailLabel}>Outcome</AppText>
                <AppText style={[styles.detailValue, { color: colors.green_5 }]}>
                  {dispute.outcome}
                </AppText>
              </View>
            </View>
          </View>
        )
      })}

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <InfoIcon color={colors.darkgray_1}/>
        <AppText style={styles.infoBannerText}>
          Disputes must be filed within{' '}
          <AppText style={styles.infoBannerBold}>72 hours</AppText> of shoot
          completion. Castly's Trust & Safety team reviews all disputes within 3
          business days.
        </AppText>
      </View>
    </View>
  )
}

export default DisputeHistory

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(12),
  },

  // Card
  card: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    borderWidth: 1,
    borderColor: colors.white_1,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: correctSize(14),
    gap: correctSize(8),
  },
  cardHeaderLeft: {
    flex: 1,
    gap: correctSize(3),
  },
  jobTitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  meta: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  statusBadge: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.white_1,
  },

  // Details
  detailsCard: {
    backgroundColor: colors.lightBlue_5,
    margin: correctSize(12),
    borderRadius: correctSize(10),
    padding: correctSize(12),
    gap: correctSize(8),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  detailValue: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },

  // Info Banner
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    backgroundColor: colors.lightBlue_5,
    borderRadius: correctSize(14),
    borderWidth: 1,
    borderColor: colors.gray,
    padding: correctSize(14),
  },
  infoBannerIcon: {
    fontSize: 14,
    color: colors.blue_7,
    marginTop: 1,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
    lineHeight: correctSize(18),
  },
  infoBannerBold: {
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
})