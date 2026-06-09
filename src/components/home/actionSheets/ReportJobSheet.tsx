import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import ActionSheet, {
  ActionSheetRef,
  ScrollView,
} from 'react-native-actions-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import FlagIcon from '../../../assets/svg/kyc/FlagIcon';
import WarningIcons from '../../../assets/svg/common/WarningIcons';
import CustomButton from '../../common/CustomButton';
import Icons from '../../vectorIcons/Icons';
import {
  JobReportReason,
  ReportJobResponse,
  useReportJobMutation,
} from '../../../services/applicationApi';

export type ReportJobData = {
  id: string;
  title?: string;
  brandName?: string;
};

type Props = {
  sheetRef: React.RefObject<ActionSheetRef | null>;
  job?: ReportJobData | null;
  onClose?: () => void;
};

type Step = 'form' | 'success';

const MAX_DETAILS_LENGTH = 2000;

const REPORT_REASONS = [
  {
    id: 'scam',
    emoji: '🚨',
    label: 'Scam or fraudulent listing',
    reason: JobReportReason.SCAM_OR_FRAUDULENT,
  },
  {
    id: 'misleading',
    emoji: '💰',
    label: 'Misleading pay or job conditions',
    reason: JobReportReason.MISLEADING_PAY_OR_CONDITIONS,
  },
  {
    id: 'filled',
    emoji: '🔒',
    label: 'Position already filled / closed',
    reason: JobReportReason.POSITION_CLOSED,
  },
  {
    id: 'spam',
    emoji: '📋',
    label: 'Spam or duplicate listing',
    reason: JobReportReason.SPAM_OR_DUPLICATE,
  },
  {
    id: 'inappropriate',
    emoji: '⚠️',
    label: 'Inappropriate or offensive content',
    reason: JobReportReason.INAPPROPRIATE_CONTENT,
  },
  {
    id: 'other',
    emoji: '❓',
    label: 'Other reason',
    reason: JobReportReason.OTHER,
  },
] as const;

const generateReference = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `RPT-${code}`;
};

const getReferenceFromResponse = (response?: ReportJobResponse) =>
  response?.reference ?? response?.data?.reference ?? generateReference();

const ReportJobSheet = ({ sheetRef, job, onClose }: Props) => {
  const [step, setStep] = useState<Step>('form');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [details, setDetails] = useState('');
  const [referenceCode, setReferenceCode] = useState('');

  const insets = useSafeAreaInsets();
  const bottomInset =
    Platform.OS === 'android' ? correctSize(48) : insets.bottom;

  const [reportJob, { isLoading }] = useReportJobMutation();

  const resetState = useCallback(() => {
    setStep('form');
    setSelectedId(null);
    setDetails('');
    setReferenceCode('');
  }, []);

  const handleSheetClose = useCallback(() => {
    resetState();
    onClose?.();
  }, [onClose, resetState]);

  const handleClose = useCallback(() => {
    sheetRef.current?.hide();
  }, [sheetRef]);

  const handleSubmit = useCallback(async () => {
    const selectedReason = REPORT_REASONS.find(r => r.id === selectedId);
    if (!selectedReason || !job?.id || isLoading) return;

    const trimmedDetails = details.trim();

    try {
      const response = await reportJob({
        jobId: job.id,
        reason: selectedReason.reason,
        ...(trimmedDetails ? { additionalDetails: trimmedDetails } : {}),
      }).unwrap();

      setReferenceCode(getReferenceFromResponse(response));
      setStep('success');
    } catch (error: unknown) {
      const message = (error as { data?: { message?: string | string[] } })?.data
        ?.message;
      Toast.show({
        type: 'error',
        text1: 'Failed to submit report',
        text2:
          (Array.isArray(message) ? message[0] : message) ??
          'Please try again.',
      });
    }
  }, [details, isLoading, job?.id, reportJob, selectedId]);

  const isSubmitEnabled = Boolean(selectedId) && !isLoading;

  return (
    <ActionSheet
      ref={sheetRef}
      gestureEnabled={false}
      onClose={handleSheetClose}
      containerStyle={[
        styles.sheet,
        {
          height:
            step === 'success'
              ? correctSize(520) + bottomInset
              : correctSize(700) + bottomInset,
        },
      ]}
    >
      <View style={styles.grabberWrap}>
        <View style={styles.grabber} />
      </View>

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.flagIconWrap}>
            <FlagIcon width={16} height={16} color={colors.orange_2} />
          </View>
          <View>
            <Text style={styles.title}>Report Job</Text>
            <Text style={styles.subtitle}>We'll review within 24 hours</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
          <CrossIcon fillColor={colors.darkgray_1} width={12} height={12} />
        </TouchableOpacity>
      </View>

      {step === 'form' ? (
        <>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {(job?.title || job?.brandName) && (
              <View style={styles.jobCard}>
                <WarningIcons width={13} height={13} color={colors.orange_2} />
                <View style={styles.jobCardText}>
                  <Text style={styles.jobTitle} numberOfLines={2}>
                    {job.title}
                  </Text>
                  {job.brandName ? (
                    <Text style={styles.jobBrand}>{job.brandName}</Text>
                  ) : null}
                </View>
              </View>
            )}

            <Text style={styles.sectionLabel}>
              Reason for reporting <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.optionsList}>
              {REPORT_REASONS.map(option => {
                const isSelected = selectedId === option.id;
                return (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.optionRow,
                      isSelected && styles.optionRowSelected,
                    ]}
                    onPress={() => setSelectedId(option.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.optionEmoji}>{option.emoji}</Text>
                    <Text
                      style={[
                        styles.optionLabel,
                        isSelected && styles.optionLabelSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                    {isSelected && (
                      <View style={styles.checkCircle}>
                        <Icons
                          family="Ionicons"
                          name="checkmark"
                          size={12}
                          color={colors.white}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.sectionLabel}>
              Additional details{' '}
              <Text style={styles.optional}>(optional)</Text>
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="Describe the issue in more detail…"
              placeholderTextColor={colors.gray_3}
              multiline
              maxLength={MAX_DETAILS_LENGTH}
              value={details}
              onChangeText={setDetails}
              textAlignVertical="top"
            />
            <Text style={styles.charCount}>
              {details.length}/{MAX_DETAILS_LENGTH}
            </Text>

            <View style={styles.anonymousNote}>
              <Text style={styles.anonymousEmoji}>🔒</Text>
              <Text style={styles.anonymousText}>
                Your report is{' '}
                <Text style={styles.anonymousBold}>anonymous</Text>. The brand
                will not know you reported this listing.
              </Text>
            </View>
          </ScrollView>

          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(bottomInset, correctSize(16)) },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.submitBtn,
                isSubmitEnabled
                  ? styles.submitBtnEnabled
                  : styles.submitBtnDisabled,
              ]}
              disabled={!isSubmitEnabled}
              onPress={handleSubmit}
              activeOpacity={0.85}
            >
              <FlagIcon
                width={16}
                height={16}
                color={isSubmitEnabled ? colors.white : colors.gray_3}
              />
              <Text
                style={[
                  styles.submitBtnText,
                  !isSubmitEnabled && styles.submitBtnTextDisabled,
                ]}
              >
                {isLoading ? 'Submitting...' : 'Submit Report'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <View style={styles.successContent}>
            <View style={styles.successIconWrap}>
              <View style={styles.successIconInner}>
                <Icons
                  family="Ionicons"
                  name="checkmark"
                  size={22}
                  color={colors.white}
                />
              </View>
            </View>

            <Text style={styles.successTitle}>Report Submitted</Text>
            <Text style={styles.successMessage}>
              Thank you for helping keep Castly safe. Our team will review this
              listing within 24 hours.
            </Text>

            <View style={styles.referenceBox}>
              <Text style={styles.referenceCode}>
                Reference: {referenceCode}
              </Text>
              <Text style={styles.referenceHint}>Keep this for your records</Text>
            </View>
          </View>

          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(bottomInset, correctSize(16)) },
            ]}
          >
            <CustomButton
              title="Done"
              style={styles.doneBtn}
              textStyle={styles.doneBtnText}
              onPress={handleClose}
            />
          </View>
        </>
      )}
    </ActionSheet>
  );
};

export default ReportJobSheet;

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: correctSize(28),
    borderTopRightRadius: correctSize(28),
  },
  grabberWrap: {
    alignItems: 'center',
    paddingTop: correctSize(16),
  },
  grabber: {
    width: correctSize(48),
    height: correctSize(4),
    borderRadius: 99,
    backgroundColor: colors.gray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(20),
    paddingTop: correctSize(16),
    paddingBottom: correctSize(12),
    borderBottomWidth: 0.5,
    borderBottomColor: colors.white_1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(10),
    flex: 1,
  },
  flagIconWrap: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 14,
    backgroundColor: colors.light_red2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  subtitle: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(2),
  },
  closeBtn: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 99,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: correctSize(20),
    paddingTop: correctSize(16),
    paddingBottom: correctSize(8),
  },
  jobCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    backgroundColor: colors.light_red2,
    borderRadius: correctSize(14),
    borderWidth: 0.7,
    borderColor: colors.light_orange,
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(10),
    marginBottom: correctSize(20),
  },
  jobCardText: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkBrown,
  },
  jobBrand: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.red_2,
    marginTop: correctSize(2),
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    marginBottom: correctSize(10),
  },
  required: {
    color: colors.orange_2,
  },
  optional: {
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    textTransform: 'none',
    letterSpacing: 0,
  },
  optionsList: {
    gap: correctSize(8),
    marginBottom: correctSize(20),
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
    borderRadius: correctSize(14),
    borderWidth: 1.5,
    borderColor: colors.gray,
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(14),
    backgroundColor: colors.white,
  },
  optionRowSelected: {
    borderColor: colors.orange_2,
    backgroundColor: colors.light_red2,
  },
  optionEmoji: {
    fontSize: 15,
  },
  optionLabel: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray,
  },
  optionLabelSelected: {
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.orange_2,
  },
  checkCircle: {
    width: correctSize(20),
    height: correctSize(20),
    borderRadius: 99,
    backgroundColor: colors.orange_2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    borderWidth: 0.7,
    borderColor: colors.gray,
    borderRadius: correctSize(14),
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(12),
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
    minHeight: correctSize(84),
  },
  charCount: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    textAlign: 'right',
    marginTop: correctSize(4),
  },
  anonymousNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(8),
    backgroundColor: colors.lightBlue_5,
    borderWidth: 0.7,
    borderColor: colors.white_1,
    borderRadius: correctSize(14),
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(10),
    marginTop: correctSize(20),
  },
  anonymousEmoji: {
    fontSize: 13,
    lineHeight: correctSize(20),
  },
  anonymousText: {
    flex: 1,
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    lineHeight: correctSize(18),
  },
  anonymousBold: {
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray,
  },
  footer: {
    paddingHorizontal: correctSize(20),
    paddingTop: correctSize(12),
    borderTopWidth: 0.5,
    borderTopColor: colors.white_1,
    backgroundColor: colors.white,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: correctSize(8),
    height: correctSize(48),
    borderRadius: correctSize(14),
  },
  submitBtnDisabled: {
    backgroundColor: colors.white_1,
  },
  submitBtnEnabled: {
    backgroundColor: colors.orange_2,
  },
  submitBtnText: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.white,
  },
  submitBtnTextDisabled: {
    color: colors.gray_3,
  },
  successContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: correctSize(36),
    paddingVertical: correctSize(24),
  },
  successIconWrap: {
    width: correctSize(64),
    height: correctSize(64),
    borderRadius: correctSize(16),
    backgroundColor: colors.green_1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: correctSize(16),
  },
  successIconInner: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 99,
    backgroundColor: colors.green_5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    fontSize: 20,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: correctSize(12),
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    textAlign: 'center',
    lineHeight: correctSize(21),
    maxWidth: correctSize(260),
  },
  referenceBox: {
    marginTop: correctSize(24),
    width: '100%',
    backgroundColor: colors.green_1,
    borderWidth: 0.7,
    borderColor: colors.green_4,
    borderRadius: correctSize(14),
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(12),
    alignItems: 'center',
  },
  referenceCode: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.green_5,
  },
  referenceHint: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkGreen3,
    marginTop: correctSize(2),
  },
  doneBtn: {
    backgroundColor: colors.darkgray_1,
    borderRadius: correctSize(14),
    height: correctSize(48),
  },
  doneBtnText: {
    color: colors.white,
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
  },
});
