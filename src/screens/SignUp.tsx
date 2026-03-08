import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import LogoHeader from '../components/comman/LogoHeader';
import { colors } from '../utils/colors';
import { Fonts } from '../assets/fonts';
import CustomInput from '../components/comman/CustomInput';
import CustomButton from '../components/comman/CustomButton';
import { stackRoutes } from '../navigation/screenIds';
import { btmContainer } from '../utils/layout';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Toast from 'react-native-toast-message';
import { font } from '../utils/font';
import { inputIcons } from '../utils/iconConfig';
import {
  useGoogleSigninMutation,
  useRegisterUserMutation,
} from '../services/authApi';
import { correctSize } from '../utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLazyGetPortfolioQuery } from '../services/profileAPI';
import { useDispatch } from 'react-redux';
import { setLoggedIn, setUserData } from '../redux/reducers/userSlice';
import { useNavigation } from '@react-navigation/native';
import { AuthProps } from '../navigation/navigationTypes';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
export default function SignUp() {
  const navigation = useNavigation<AuthProps>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [registerUser, { isLoading, error, data }] = useRegisterUserMutation();
  const [getPortfolio] = useLazyGetPortfolioQuery();
  const [googleSignin, { isLoading: isGoogleLoading, isSuccess }] =
    useGoogleSigninMutation();

  const dispatch = useDispatch();

  const handeleSignUp = async (provider: any) => {
    const trimmedEmail = email.trim();
    if (trimmedEmail.length === 0) {
      return setEmailError('Please Enter Email*');
    }

    const emailRegex =
      /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    if (!emailRegex.test(trimmedEmail)) {
      return setEmailError('*Invalid email');
    }

    if (!password) {
      return setPasswordError('Please Enter Password*');
    } else if (password.length < 8) {
      return setPasswordError('Must be at least 8 characters');
    } else if (!/[A-Z]/.test(password)) {
      return setPasswordError('Must contain one uppercase letter');
    } else if (!/\d/.test(password)) {
      return setPasswordError('Must contain one number');
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return setPasswordError('Must contain one special character');
    }
    try {
      const payload = {
        email: trimmedEmail.toLowerCase(),
        password: password,
        role: 'TALENT',
        provider: provider, //"EMAIL"
      };
      const res: any = await registerUser(payload).unwrap();
      Toast.show({
        type: 'success',
        text1: res?.data?.message || 'Please check your email',
      });
      setTimeout(() => {
        navigation.navigate(stackRoutes.Login);
        setEmail('');
        setPassword('');
      }, 200);
    } catch (err: any) {
      console.log('API Error:', err);
      Toast.show({
        type: 'error',
        text1: 'SignUp Failed',
        text2: err?.data?.message || err?.error || err.message,
      });
    }
  };

  async function handleGoogleLogin() {
    try {
      await GoogleSignin.hasPlayServices();
      const { data } = await GoogleSignin.signIn();

      const payload = {
        provider: 'GOOGLE',
        token: data?.idToken,
        role: 'TALENT',
      };

      const response = await googleSignin(payload).unwrap();

      const token = response?.data?.token;
      if (!token) throw new Error('Token not found');

      await AsyncStorage.setItem('isAuth', token);

      const { data: userData } = await getPortfolio().unwrap();
      dispatch(setUserData(userData));
      dispatch(setLoggedIn(true));
    } catch (error) {
      console.log('Google login error:', error);
    }
  }

  const handleNavigation = () => {
    navigation.navigate(stackRoutes.Login);
  };

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={20}
      >
        <ScrollView
          style={styles.logoHeaderContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.body}>
            <LogoHeader />
            <Text style={styles.mainHeading}>Create Your Account</Text>
            <Text style={styles.subHeading}>
              Join Castly and get discovered by top brands in the UAE. No
              agents, no fees— just direct opportunities.
            </Text>

            {/* Email Input */}
            <CustomInput
              label="Email"
              leftIcon={inputIcons.email}
              containerStyle={styles.emailInputContainer}
              labelStyle={styles.inputLabel}
              inputContainerStyle={styles.inputFieldContainer}
              inputStyle={styles.inputField}
              value={email}
              onChangeText={(val: any) => {
                setEmail(val);
                setEmailError('');
              }}
              secureTextEntry={false}
              placeholder="you@example.com"
              errorMessage={emailError}
              errorStyle={styles.errorText}
              placeholderTextColor={colors.gray_2}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Password Input */}
            <CustomInput
              label="Password"
              leftIcon={inputIcons.lock}
              containerStyle={styles.passwordInputContainer}
              labelStyle={styles.inputLabel}
              inputContainerStyle={styles.inputFieldContainer}
              inputStyle={styles.inputField}
              value={password}
              onChangeText={(val: any) => {
                setPassword(val);
                setPasswordError('');
              }}
              secureTextEntry={true}
              placeholder="Create a strong password"
              errorMessage={passwordError}
              errorStyle={styles.errorText}
              placeholderTextColor={colors.gray_2}
              keyboardType="default"
            />

            <Text style={styles.passwordHint}>
              Must contain at least 8 characters, including uppercase, a number,
              and a special character
            </Text>

            <CustomButton
              title="Continue with Email"
              onPress={() => handeleSignUp('EMAIL')}
              loading={isLoading}
              style={styles.primaryButton}
              textStyle={styles.primaryButtonText}
            />
            {error && (
              <Text style={styles.signUpError}>
                {('data' in error && (error.data as any)?.message) ||
                  'SignUp failed'}
              </Text>
            )}

            {/* <View style={styles.lineContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View> */}

            {/* <CustomButton
            title="Continue with Mobile"
            onPress={() => Alert.alert('This feature will implement later')}
            disabled
            style={styles.outlineButton}
            textStyle={styles.outlineButtonText}
          />

          <Text style={styles.mobileLabel}>Mobile Number</Text>

          <View style={styles.numberContainer}>
            <View style={styles.numberFormat}>
              <Text style={styles.countryCode}>+971</Text>
            </View>

            <CustomInput
              leftIcon={inputIcons.phone}
              containerStyle={styles.mobileInputContainer}
              inputContainerStyle={[
                styles.inputFieldContainer,
                styles.mobileInputField,
              ]}
              inputStyle={styles.inputField}
              value={mobileNumber}
              onChangeText={setMobileNumber}
              placeholder={'50 123 4567'}
              errorMessage={mobileNumberError}
              errorStyle={styles.errorText}
              placeholderTextColor={colors.gray_2}
            />
          </View> */}

            <View style={styles.lineContainer}>
              <View style={styles.line} />
              <Text style={styles.orSignUpText}>OR SIGN UP WITH</Text>
              <View style={styles.line} />
            </View>

            <CustomButton
              title="Continue with Google"
              icon={{
                name: 'google',
                family: 'FontAwesome',
                color: colors.black,
                size: 20,
              }}
              onPress={() => handleGoogleLogin()}
              style={styles.outlineButton}
              textStyle={styles.outlineButtonText}
            />

            {/* <CustomButton
            title="Continue with Facebook"
            icon={{
              name: 'logo-facebook',
              family: 'Ionicons',
              color: colors.white,
              size: 20,
            }}
            onPress={() => Alert.alert('This feature will implement later')}
            disabled
            style={styles.facebookButton}
            textStyle={styles.facebookButtonText}
          /> */}

            <Text style={styles.agreementText}>
              By continuing, you agree to Castly's
            </Text>
            <Text style={styles.termsText}>
              Terms of Service <Text style={styles.andText}>and </Text>Privacy
              Policy
            </Text>
          </View>

          <View style={btmContainer.bottomContainer}>
            <Text style={styles.haveAccountText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => handleNavigation()}>
              <Text style={styles.loginLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  signUpError: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red,
  },
  body: {
    paddingHorizontal: correctSize(24),
  },
  logoHeaderContainer: {
    marginTop: correctSize(20),
  },
  mainHeading: {
    fontSize: 36,
    color: colors.black,
    fontFamily: Fonts.InriaSerif_Bold,
    marginTop: correctSize(55),
    lineHeight: 40,
    marginBottom: correctSize(12),
  },
  subHeading: {
    fontSize: 16,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    lineHeight: 30,
    marginBottom: correctSize(41),
  },
  // Input Styles
  emailInputContainer: {
    marginBottom: correctSize(19),
  },
  passwordInputContainer: {
    marginBottom: correctSize(6),
  },
  mobileInputContainer: {
    width: '75%',
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Medium,
    marginBottom: correctSize(4),
    color: colors.black,
  },
  inputFieldContainer: {
    height: 56,
    borderColor: colors.gray,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 2,
    paddingHorizontal: correctSize(16),
  },
  mobileInputField: {
    width: '100%',
  },
  inputField: {
    fontSize: 16,
    color: colors.black,
  },

  // Error Styles
  errorText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red,
  },
  // Other Styles
  passwordHint: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    marginBottom: correctSize(20),
    textAlign: 'center',
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: correctSize(20),
    marginVertical: correctSize(24),
  },
  line: {
    height: 1,
    borderWidth: 1,
    borderColor: colors.gray,
    flex: 1,
  },
  orText: {
    alignSelf: 'center',
    fontSize: 14,
    color: colors.gray_3,
    fontFamily: Fonts?.Inter_Medium,
    marginLeft: correctSize(16),
    marginRight: correctSize(16),
  },
  mobileLabel: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts?.Inter_Medium,
    marginBottom: correctSize(7),
  },
  numberContainer: {
    flexDirection: 'row',
  },
  numberFormat: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: correctSize(20),
    borderWidth: 2,
    borderColor: colors.gray,
    borderRadius: 12,
    marginEnd: correctSize(10),
  },
  countryCode: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts?.Inter_Medium,
  },
  orSignUpText: {
    alignSelf: 'center',
    fontSize: 14,
    color: colors.gray_3,
    fontFamily: Fonts?.Inter_Medium,
    marginLeft: correctSize(16),
    marginRight: correctSize(16),
  },
  agreementText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    alignSelf: 'center',
    marginBottom: correctSize(3),
  },
  termsText: {
    color: colors.purple,
    textAlign: 'center',
    ...font(16, 500),
    marginVertical: correctSize(4),
  },
  andText: {
    color: colors.black_1,
  },
  haveAccountText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    alignSelf: 'center',
  },
  loginLink: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Medium,
    color: colors.purple,
    alignSelf: 'center',
    marginBottom: correctSize(16),
    marginTop: correctSize(6),
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 16,
  },
  primaryButtonText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 16,
    color: colors.black,
    textTransform: 'none',
    textAlign: 'center',
  },

  outlineButton: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.gray,
    paddingVertical: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineButtonText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 16,
    color: colors.black,
    textTransform: 'none',
    textAlign: 'center',
  },

  facebookButton: {
    backgroundColor: colors.blue,
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  facebookButtonText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 16,
    color: colors.white,
    textTransform: 'none',
    textAlign: 'center',
  },
});
