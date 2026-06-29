import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CustomButton from '../../common/CustomButton';
import {
  useSendDeleteAccountOtpMutation,
  useVerifyDeleteAccountOtpMutation,
} from '../../../services/authApi';
import AppText from '../../common/AppText';
import { showToast } from '../../../utils/toast';

interface Props {
  actionSheetRef: React.RefObject<ActionSheetRef | null>;
  email: string;
  onDeleted: () => void;
}

const RESEND_SECONDS = 90;

const DeleteAccountSheet = ({ actionSheetRef, email, onDeleted }: Props) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(RESEND_SECONDS);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const [sendOtp, { isLoading: isResending }] =
    useSendDeleteAccountOtpMutation();
  const [verifyOtp, { isLoading: isVerifying }] =
    useVerifyDeleteAccountOtpMutation();

  const isOtpComplete = otp.every(d => d.trim() !== '');
  const isResendDisabled = timer > 0;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const resetOtp = () => {
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleChangeText = (text: string, index: number) => {
    if (text.length > 1) text = text.charAt(text.length - 1);
    const next = [...otp];
    next[index] = text;
    setOtp(next);
    if (text && index < otp.length - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (isResendDisabled || isResending) return;
    resetOtp();
    try {
      await sendOtp({ email }).unwrap();
      setTimer(RESEND_SECONDS);
      showToast( 'success', 'Code resent successfully!' );
    } catch (e: any) {
     showToast( 'error',
        e?.data?.message ?? 'Failed to resend code. Please try again.',
      );
    }
  };

  const handleVerify = async () => {
    if (!isOtpComplete) return;
    const otpCode = otp.join('');
    try {
      await verifyOtp({ email, otpCode }).unwrap();
      actionSheetRef.current?.hide();
      onDeleted();
    } catch (e: any) {
      showToast('error',
        e?.data?.message ?? 'Invalid OTP. Please try again.',
      );
    }
  };

  return (
    <ActionSheet
      ref={actionSheetRef}
      gestureEnabled
      containerStyle={styles.sheet}
      keyboardHandlerEnabled
      onClose={() => {
        setOtp(['', '', '', '']);
        setTimer(RESEND_SECONDS);
      }}
    >
      <View style={styles.body}>
        <AppText style={styles.title}>Confirm Account Deletion</AppText>
        <AppText style={styles.subtitle}>
          We sent a 4-digit code to{'\n'}
          <AppText style={styles.email}>{email}</AppText>
        </AppText>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              style={[styles.otpInput, digit ? styles.otpInputFilled : {}]}
              value={digit}
              onChangeText={text => handleChangeText(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              allowFontScaling={false}
  maxFontSizeMultiplier={1}
            />
          ))}
        </View>

        <AppText style={styles.timerText}>
          Code expires in {formatTime(timer)}
        </AppText>

        <View style={styles.resendRow}>
          <AppText style={styles.resendLabel}>Didn't receive the code?</AppText>
          <TouchableOpacity
            onPress={handleResend}
            disabled={isResendDisabled || isResending}
          >
            <AppText
              style={[
                styles.resendBtn,
                (isResendDisabled || isResending) && styles.resendBtnDisabled,
              ]}
            >
              {isResending ? 'Resending...' : 'Resend Code'}
            </AppText>
          </TouchableOpacity>
        </View>

        <AppText style={styles.warning}>
          This will permanently delete your Castly account and all your data.
          This action cannot be undone.
        </AppText>

        <CustomButton
          title="Delete Account"
          style={styles.deleteBtn}
          textStyle={styles.deleteBtnText}
          onPress={handleVerify}
          loading={isVerifying}
          disabled={!isOtpComplete || isVerifying}
        />

        <CustomButton
          title="Cancel"
          style={styles.cancelBtn}
          textStyle={styles.cancelBtnText}
          onPress={() => actionSheetRef.current?.hide()}
          disabled={isVerifying}
        />
      </View>
    </ActionSheet>
  );
};

export default DeleteAccountSheet;

const styles = StyleSheet.create({
  sheet: {
    paddingBottom: correctSize(24),
  },
  body: {
    paddingHorizontal: correctSize(24),
    paddingTop: correctSize(24),
  },
  title: {
    fontSize: 22,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    textAlign: 'center',
    marginBottom: correctSize(8),
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    textAlign: 'center',
    marginBottom: correctSize(24),
  },
  email: {
    color: colors.darkgray_1,
    fontFamily: Fonts.Inter_SemiBold,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: correctSize(16),
  },
  otpInput: {
    width: correctSize(56),
    height: correctSize(64),
    borderWidth: 2,
    borderColor: colors.gray,
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.darkgray_1,
    backgroundColor: colors.white,
  },
  otpInputFilled: {
    borderColor: colors.red_3,
    backgroundColor: '#F9FAFB',
  },
  timerText: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    textAlign: 'center',
    marginBottom: correctSize(16),
  },
  resendRow: {
    alignItems: 'center',
    marginBottom: correctSize(20),
  },
  resendLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    marginBottom: correctSize(4),
  },
  resendBtn: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.red_3,
  },
  resendBtnDisabled: {
    color: colors.gray,
  },
  warning: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    textAlign: 'center',
    marginBottom: correctSize(16),
    lineHeight: 18,
  },
  deleteBtn: {
    backgroundColor: colors.red_3,
    marginBottom: correctSize(10),
  },
  deleteBtnText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.white,
  },
  cancelBtn: {
    backgroundColor: colors.white_1,
  },
  cancelBtnText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
});
