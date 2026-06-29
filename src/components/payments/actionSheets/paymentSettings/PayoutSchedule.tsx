import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import ClockIcon from '../../../../assets/svg/Home/ClockIcon';
import InfoIcon from '../../../../assets/svg/common/InfoIcon';
import AppText from '../../../common/AppText';

type TimelineStep = {
  day: string;
  title: string;
  description: string;
  completed: boolean;
  stepNumber?: number;
};

const TIMELINE_STEPS: TimelineStep[] = [
  {
    day: 'DAY 0',
    title: 'Shoot Marked Complete',
    description: 'You tap "Mark Shoot Complete" — escrow timer starts',
    completed: true,
  },
  {
    day: 'DAY 1–3',
    title: 'Brand Confirmation',
    description: 'Brand has 72 hours to raise a dispute. No dispute = auto-proceed',
    completed: true,
  },
  {
    day: 'DAY 3',
    title: 'Escrow Released',
    description: 'Castly releases funds from MamoPay escrow to your wallet',
    completed: false,
    stepNumber: 3,
  },
  {
    day: 'DAY 3–5',
    title: 'MamoPay Processing',
    description: 'MamoPay processes and initiates payout to your IBAN',
    completed: false,
    stepNumber: 4,
  },
  {
    day: 'DAY 5–14',
    title: 'Bank Transfer',
    description: 'Funds arrive in your UAE bank account (same-day for ENBD/ADCB)',
    completed: false,
    stepNumber: 5,
  },
]

const PayoutSchedule = () => {
  return (
    <View style={styles.wrapper}>
      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <ClockIcon width={15} height={15} color={colors.green_5}/>
        <View style={styles.infoBannerContent}>
          <AppText style={styles.infoBannerTitle}>Up to 14 business days</AppText>
          <AppText style={styles.infoBannerSub}>
            Most payouts reach your bank within 3–5 days. 14 days is the maximum SLA.
          </AppText>
        </View>
      </View>

      {/* Timeline */}
      <View style={styles.timeline}>
        {TIMELINE_STEPS.map((step, index) => {
          const isLast = index === TIMELINE_STEPS.length - 1;
          return (
            <View key={step.title} style={styles.timelineRow}>
              <View style={styles.timelineLeft}>
                <View style={[styles.stepCircle, step.completed && styles.stepCircleCompleted]}>
                  {step.completed ? (
                    <AppText style={styles.checkmark}>✓</AppText>
                  ) : (
                    <AppText style={styles.stepNumber}>{step.stepNumber}</AppText>
                  )}
                </View>
                {!isLast && (
                  <View style={[styles.line, step.completed && styles.lineCompleted]} />
                )}
              </View>
              <View style={styles.timelineContent}>
                <AppText style={styles.dayLabel}>{step.day}</AppText>
                <AppText style={styles.stepTitle}>{step.title}</AppText>
                <AppText style={styles.stepDescription}>{step.description}</AppText>
              </View>
            </View>
          )
        })}
      </View>

      {/* Warning Note */}
      <View style={styles.warningBanner}>
        <InfoIcon color={colors.darkBrown}/>
        <AppText style={styles.warningText}>
          Public holidays and weekends in the UAE may extend processing times.
          Castly is not responsible for banking delays beyond our control.
        </AppText>
      </View>
    </View>
  )
}

export default PayoutSchedule

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(16),
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(12),
    backgroundColor: colors.green_1,
    borderRadius: correctSize(14),
    borderWidth: 1,
    borderColor: colors.green_5,
    padding: correctSize(14),
  },
  infoBannerIcon: { fontSize: 18, marginTop: 1 },
  infoBannerContent: { flex: 1, gap: correctSize(4) },
  infoBannerTitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.green_5,
  },
  infoBannerSub: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.green_5,
    lineHeight: correctSize(18),
    opacity: 0.8,
  },
  timeline: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    padding: correctSize(16),
  },
  timelineRow: {
    flexDirection: 'row',
    gap: correctSize(14),
  },
  timelineLeft: {
    alignItems: 'center',
    width: correctSize(32),
  },
  stepCircle: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 99,
    backgroundColor: colors.lightBlue_5,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.white_1,
  },
  stepCircleCompleted: {
    backgroundColor: colors.darkgray_1,
    borderColor: colors.darkgray_1,
  },
  checkmark: {
    fontSize: 14,
    color: colors.primary,
    fontFamily: Fonts.Inter_Bold,
  },
  stepNumber: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.gray_3,
  },
  line: {
    width: 1.5,
    flex: 1,
    minHeight: correctSize(24),
    backgroundColor: colors.white_1,
    marginVertical: correctSize(4),
  },
  lineCompleted: { backgroundColor: colors.darkgray_1 },
  timelineContent: {
    flex: 1,
    paddingBottom: correctSize(20),
    gap: correctSize(3),
  },
  dayLabel: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.gray_3,
    letterSpacing: 0.8,
  },
  stepTitle: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  stepDescription: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    lineHeight: correctSize(18),
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    backgroundColor: colors.yellow_4,
    borderRadius: correctSize(14),
    borderWidth: 1,
    borderColor: colors.yellow_5,
    padding: correctSize(14),
  },
  warningIcon: { fontSize: 14, color: colors.orange_4, marginTop: 1 },
  warningText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkBrown,
    lineHeight: correctSize(18),
  },
})