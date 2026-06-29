import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { correctSize } from '../../utils'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import CalendarIcon from '../../assets/svg/common/CalendarIcon'
import { formatDate } from '../../utils/formatDate'
import AppText from '../common/AppText'

type Hold = {
       escrowId?: string,
      applicationId?: string,
      jobTitle?: string,
      brandName?: string,
      shootWindow?: string,
      status?: string,
      grossEscrow?: number | string,
      castlyFee?: number,
      youReceive?: number,
      expectedReleaseAt?: string,
      canOpenDispute?: boolean
}

type Props = {
  holds: Hold
}


const ActiveHolds = ({ holds }: Props) => {
  return (
    <View>
      <AppText style={styles.sectionTitle}>Active Holds</AppText>


          <View  style={styles.card}>
            {/* Job Header */}
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <AppText style={styles.jobTitle}>{holds?.jobTitle}</AppText>
                <AppText style={styles.jobMeta}>
                  {holds?.brandName} · {holds?.shootWindow}
                </AppText>
              </View>
              <View style={styles.badge}>
                <AppText style={styles.badgeText}>Funds Locked 🔒</AppText>
              </View>
            </View>

            {/* Breakdown */}
            <View style={styles.breakdown}>
              <View style={styles.breakdownRow}>
                <AppText style={styles.breakdownLabel}>Gross Escrow</AppText>
                <AppText style={styles.breakdownValue}>
                  AED {holds?.grossEscrow}
                </AppText>
              </View>
              <View style={styles.breakdownRow}>
                <AppText style={styles.breakdownLabel}>Castly Fee ({holds?.castlyFee}%)</AppText>
                <AppText style={[styles.breakdownValue, styles.feeText]}>
                  -AED {holds?.castlyFee}
                </AppText>
              </View>
              <View style={styles.divider} />
              <View style={styles.breakdownRow}>
                <AppText style={styles.netLabel}>You'll Receive</AppText>
                <AppText style={styles.netValue}>
                  AED {holds?.youReceive}
                </AppText>
              </View>
            </View>

            {/* Expected Date */}
            <View style={styles.expectedRow}>
              <CalendarIcon width={13} height={13} color={colors.green_5} />
              <AppText style={styles.expectedText}>
                Expected: {formatDate(holds?.expectedReleaseAt)}
              </AppText>
            </View>
          </View>
    </View>
  )
}

export default ActiveHolds

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: correctSize(12),
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    padding: correctSize(16),
    marginBottom: correctSize(12),
    borderWidth:1,
    borderColor:colors.white_1
  },

  // Card Header
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: correctSize(14),
    gap: correctSize(8),
  },
  cardHeaderLeft: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(20),
    marginBottom: correctSize(3),
  },
  jobMeta: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  badge: {
    backgroundColor: colors.green_1,
    borderRadius: 20,
    paddingHorizontal: correctSize(10),
    paddingVertical: correctSize(4),
  },
  badgeText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Medium,
    color: colors.green_5,
  },

  // Breakdown
  breakdown: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: correctSize(10),
    padding: correctSize(12),
    marginBottom: correctSize(12),
    gap: correctSize(6),
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  breakdownValue: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  feeText: {
    color: colors.red,
    fontFamily:Fonts.Inter_Regular
  },
  divider: {
    height: 0.5,
    backgroundColor: colors.gray,
    marginVertical: correctSize(4),
  },
  netLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  netValue: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.green_5,
  },

  // Expected
  expectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(6),
    backgroundColor: colors.green_1,
    borderRadius: correctSize(10),
    paddingHorizontal: correctSize(12),
    paddingVertical: correctSize(10),
  },
  expectedText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.green_5,
  },
})