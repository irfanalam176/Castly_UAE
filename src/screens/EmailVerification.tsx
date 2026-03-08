import { View, Text, StyleSheet,ScrollView, Platform } from 'react-native';
import React, { useEffect, useState } from 'react';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import LogoHeader from '../components/comman/LogoHeader';
import { correctSize } from '../utils';
import { Fonts } from '../assets/fonts';
import { colors } from '../utils/colors';
import CustomInput from '../components/comman/CustomInput';
import EmailOutlineIcon from '../assets/svg/Profile/EmailOutlineIcon';
import CustomButton from '../components/comman/CustomButton';
import { useVerifyEmailMutation } from '../services/authApi';
import { useNavigation } from '@react-navigation/native';
import { stackRoutes } from '../navigation/screenIds';
import { useDispatch } from 'react-redux';
import { setEmailReducer } from '../redux/reducers/forgotPasswordSlice';
import { AuthProps } from '../navigation/navigationTypes';
const EmailVerification = () => {
   const navigation = useNavigation<AuthProps>() 
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isEmailTouched, setIsEmailTouched] = useState(false);

  const dispatch = useDispatch<any>()
  const[verifyEmail,{isSuccess,isLoading,isError}] = useVerifyEmailMutation()

  useEffect(() => {
  if (isSuccess) {
    navigation.navigate(stackRoutes.Otp);
  }
}, [isSuccess]);
  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateEmail = (value: string) => {
    if (!value.trim()) {
      return 'Email address is required';
    }
    if (!emailRegex.test(value)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    
    // Validate in real-time if the field has been touched
    if (isEmailTouched) {
      const error = validateEmail(text);
      setEmailError(error);
    }
  };


  const handleSendVerificationCode = async() => {
    // Validate email before sending
    const error = validateEmail(email);
    setEmailError(error);
    setIsEmailTouched(true);

    if (!error) {
      const res = await verifyEmail({email}).unwrap()
      dispatch(setEmailReducer(email))
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView>
        <View style={styles.content}>
          <LogoHeader />

          {/* Content */}
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.subtitle}>
            No worries! Enter your email address and we'll send you 6 digit
            verification code.
          </Text>

          <CustomInput
            label="Email Address"
            inputContainerStyle={[
              styles.input,
              emailError && isEmailTouched ? styles.inputError : {},
            ]}
            placeholder="you@example.com"
            placeholderTextColor={colors.gray}
            leftSvgIcon={<EmailOutlineIcon />}
            value={email}
            onChangeText={handleEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          {emailError && isEmailTouched ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}

          <CustomButton
            title="Send Verification Code"
            style={styles.button}
            onPress={handleSendVerificationCode}
            disabled={!!emailError || !email || isLoading}
            loading={isLoading}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Remember your password?</Text>
          <Text style={styles.backBtn}>Back to Login</Text>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default EmailVerification;

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: correctSize(24),
  },
  title: {
    fontSize: 36,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.black_1,
    marginBottom: correctSize(12),
    marginTop: correctSize(70),
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    marginBottom: correctSize(32),
  },
  input: {
    borderColor: colors.gray,
    borderWidth: 2,
    marginBottom: correctSize(16),
  },
  inputError: {
    borderColor: colors.red,
    marginBottom: correctSize(8),
  },
  errorText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.red,
    marginBottom: correctSize(16),
    marginTop: correctSize(-8),
  },
  button: {
    backgroundColor: colors.primary,
    height: correctSize(56),
        ...Platform.select({
      ios: {
        shadowColor: colors.lightBlue_10,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 6,
      },
      android: {
        elevation: 6,
        shadowColor: colors.black // black for Android
      },
    }),
  },
  footerText: {
    fontSize: 14,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(4),
    textAlign: 'center',
  },
  backBtn: {
    fontSize: 16,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.purple,
    textAlign: 'center',
  },
  footer: {
    borderTopColor: colors.gray,
    borderTopWidth: 1,
    paddingTop: correctSize(22),
    marginTop: correctSize(100),
  },
});