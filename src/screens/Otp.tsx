import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import LogoHeader from '../components/comman/LogoHeader';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import { Fonts } from '../assets/fonts';
import { colors } from '../utils/colors';
import { correctSize } from '../utils';
import ClockOutlineIcon from '../assets/svg/applications/ClockOutlineIcon';
import LockIcon from '../assets/svg/applications/LockIcon';
import CustomButton from '../components/comman/CustomButton';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { setOtopReducer } from '../redux/reducers/forgotPasswordSlice';
import { useNavigation } from '@react-navigation/native';
import { stackRoutes } from '../navigation/screenIds';
import {
  useVerifyEmailMutation,
  useVerifyOtpMutation,
} from '../services/authApi';
import Toast from 'react-native-toast-message';
import { AuthProps } from '../navigation/navigationTypes';
import { RootState } from '../redux/stores/store';

const Otp = () => {
  const navigation = useNavigation<AuthProps>();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const email = useSelector((state: RootState) => state?.forgotPassword?.email);

  const isOtpComplete = otp.every(digit => digit.trim() !== '');
  const [
    verifyEmail,
    { isSuccess: isSendOtpSuccess, isLoading: isSendOtopLoading, isError },
  ] = useVerifyEmailMutation();
  const dispatch = useDispatch();
  const [verifyOtp, { isLoading, isSuccess }] = useVerifyOtpMutation();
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

  const handleChangeText = (text: string, index: number) => {
    if (text.length > 1) {
      text = text.charAt(text.length - 1);
    }

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Move to next input
    if (text && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

 const handleVerifyCode = async () => {
  const code = otp.join('');
  const payload = {
    email: email,
    otp: code,
  };

  try {
    const res: any = await verifyOtp(payload).unwrap();
    dispatch(setOtopReducer(code));
    navigation.navigate(stackRoutes.NewPassword);
  } catch (e: any) {
    Toast.show({
      type: 'error',
      text1: 'Invalid OTP',
    });
  }
};

  async function resendEmail() {
    setTimer(60);
    setOtp(['', '', '', '', '', '']);
    try {
      const res = await verifyEmail({ email }).unwrap();
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.content}>
        <LogoHeader />

        {/* Content */}
        <Text style={styles.title}>Verify Your Email</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit code to{'\n'}
          <Text style={styles.phoneNumber}>{email}</Text>
        </Text>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              style={[
                styles.otpInput,
                digit ? styles.otpInputFilled : {},
                index === 0 ? styles.otpInputActive : {},
              ]}
              value={digit}
              onChangeText={text => handleChangeText(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Timer */}
        <View style={styles.timerContainer}>
          <View style={styles.timerIcon}>
            <ClockOutlineIcon color={colors.purple} />
          </View>
          <Text style={styles.timerText}>
            Code expires in {formatTime(timer)}
          </Text>
        </View>

        {/* Resend Code */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendLabel}>Didn't receive the code?</Text>
          <TouchableOpacity
            onPress={resendEmail}
            disabled={isSendOtopLoading || timer > 0}
          >
            <Text
              style={[
                styles.resendButton,
                {
                  color:
                    isSendOtopLoading || timer > 0
                      ? colors.gray_1
                      : colors.purple,
                },
              ]}
            >
              Resend Code
            </Text>
          </TouchableOpacity>
        </View>

        {/* Security Info */}
        <LinearGradient
          colors={[colors.lightBlue_2, colors.lightBlue_4]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          locations={[0, 0.7071]}
          style={styles.securityContainer}
        >
          <View style={styles.lockIcon}>
            <LockIcon width={15.75} height={18} color={colors.purple} />
          </View>
          <View style={styles.securityTextContainer}>
            <Text style={styles.securityTitle}>Secure Verification</Text>
            <Text style={styles.securityDescription}>
              This code helps us verify your identity and keep your account
              safe. Never share this code with anyone.
            </Text>
          </View>
        </LinearGradient>

        {/* Verify Button */}
        <CustomButton
          title="Reset Password"
          onPress={handleVerifyCode}
          loading={isLoading}
          disabled={!isOtpComplete || isLoading}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: correctSize(24),
    paddingBottom: correctSize(10),
  },
  title: {
    fontSize: 36,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.black_1,
    marginBottom: correctSize(12),
    marginTop: correctSize(70),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    textAlign: 'center',
    marginBottom: correctSize(32),
  },
  phoneNumber: {
    color: colors.darkgray_1,
    fontFamily: Fonts.Inter_SemiBold,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 12,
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
    color: '#2D3142',
    backgroundColor: '#FFFFFF',
  },
  otpInputFilled: {
    borderColor: colors.purple,
    backgroundColor: '#F9FAFB',
  },
  otpInputActive: {
    borderColor: colors.purple,
    backgroundColor: '#FFFFFF',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lightBlue_2,
    paddingVertical: correctSize(12),
    paddingHorizontal: correctSize(12),
    borderRadius: 999,
    alignSelf: 'center',
    marginBottom: correctSize(24),
  },
  timerIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    position: 'relative',
  },
  clock: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.purple,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.purple,
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  resendLabel: {
    fontSize: 14,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(4),
  },
  resendButton: {
    fontSize: 16,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.purple,
  },
  securityContainer: {
    flexDirection: 'row',
    padding: correctSize(21),
    borderRadius: 16,
    marginBottom: correctSize(32),
    borderWidth: 1,
    borderColor: colors.lightBlue_3,
  },
  lockIcon: {
    width: correctSize(40),
    height: correctSize(40),
    marginRight: correctSize(12),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },

  securityTextContainer: {
    flex: 1,
  },
  securityTitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
    marginBottom: correctSize(4),
  },
  securityDescription: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    lineHeight: 20,
    flexShrink: 1,
  },
  changePhoneButton: {
    backgroundColor: colors.white,

    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray,
    marginTop: correctSize(12),
  },
});

export default Otp;
