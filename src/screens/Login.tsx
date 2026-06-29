import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import LogoHeader from '../components/common/LogoHeader';
import { colors } from '../utils/colors';
import { Fonts } from '../assets/fonts';
import CustomInput from '../components/common/CustomInput';
import CustomButton from '../components/common/CustomButton';
import { stackRoutes } from '../navigation/screenIds';
import { inputIcons } from '../utils/iconConfig';
import {
  useLoginUserMutation,
  useVerifyEmailMutation,
} from '../services/authApi';
import { correctSize } from '../utils';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NavProp } from '../navigation/navigationTypes';
import { useDispatch, useSelector } from 'react-redux';
import { setIsVerify, setLogin } from '../redux/reducers/userSlice';
import { RootState } from '../redux/stores/store';
import { setSignupStep } from '../redux/reducers/onboardingSlice';
import AppText from '../components/common/AppText';
import { showToast } from '../utils/toast';
export default function Login() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const [loginUser, { isLoading: isLoginLoading }] = useLoginUserMutation();
  const [VerifyEmail, { isLoading: verifyEmailLoading }] =
    useVerifyEmailMutation();
  const onboarding = useSelector((state: RootState) => state.onboarding);
  const handleLogin = async () => {
    const trimmedEmail = email.trim();
    const payload = {
      email: trimmedEmail.toLowerCase(),
      password,
    };
    try {
      const resp = await loginUser(payload).unwrap();
      if (!resp?.user?.emailVerified) {
        await VerifyEmail(undefined).unwrap();

       showToast('success',
          'Verify Your Email',
           'OTP has been sent to your mailbox.',
        );
        navigation.navigate(stackRoutes.VerificationOTP, { email: email });
        return;
      }
      dispatch(setIsVerify(true))
      showToast( 'success',
        'Welcome back! 👋',
        'You have successfully logged in.',
      );

      setEmail('');
      setPassword('');

      if (resp.user.stepNo === 7 || onboarding.isComplete) {
        dispatch(setLogin(true));
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: stackRoutes.TabNavigator }],
          }),
        );
        return;
      }

      // incomplete onboarding — resume at next step
      const nextStep = (resp.user.stepNo ?? 1) + 1;
      dispatch(setSignupStep(nextStep));
      navigation.navigate(stackRoutes.SignUp);
    } catch (err: any) {
      showToast( 'error',
         'Login Failed',
         err?.data?.message || err?.error || err.message,
      );
    }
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
          keyboardShouldPersistTaps="handled"  
          contentContainerStyle={{ flexGrow: 1 }} 
        >
          <View style={styles.body}>
            <LogoHeader showClose={false} />
            <AppText style={styles.mainHeading}>Welcome back</AppText>
            <AppText style={styles.subHeading}>
              Log in to discover your next role.
            </AppText>

            {/* Email Input */}
            <CustomInput
              label="Email"
              leftIcon={inputIcons.email}
              containerStyle={styles.inputContainer}
              labelStyle={styles.inputLabel}
              inputContainerStyle={styles.inputFieldContainer}
              inputStyle={styles.inputField}
              value={email}
              onChangeText={val => {
                setEmail(val);
                // setLoginError('')
              }}
              secureTextEntry={false}
              placeholder="you@example.com"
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
              onChangeText={val => {
                setPassword(val);
                // setLoginError('')
              }}
              secureTextEntry={true}
              placeholder="••••••••"
              errorStyle={styles.errorText}
              placeholderTextColor={colors.gray_2}
              keyboardType="default"
            />

            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => navigation.navigate(stackRoutes.EmailVerification)}
            >
              <AppText style={styles.forgotPassword}>Forgot Password?</AppText>
            </TouchableOpacity>

            <CustomButton
              title="Login to Castly"
              onPress={handleLogin}
              loading={isLoginLoading || verifyEmailLoading}
              disabled={isLoginLoading}
              style={styles.primaryButton}
              textStyle={styles.primaryButtonText}
            />

            <View style={styles.lineContainer}>
              <View style={styles.line} />
              <AppText style={styles.orText}>OR</AppText>
              <View style={styles.line} />
            </View>

            {/* <CustomButton
            title="Continue with Phone Number"
            disabled
            style={styles.outlineButton}
            textStyle={styles.outlineButtonText}
          /> */}

            {/* <CustomButton
              title="Continue with Google"
              icon={{
                name: 'google',
                family: 'FontAwesome',
                color: colors.black,
                size: 20,
              }}
              style={styles.outlineButton}
              textStyle={styles.outlineButtonText}
              onPress={handleGoogleLogin}
            /> */}

            {/* <CustomButton
            title="Continue with Facebook"
            disabled
            icon={{
              name: 'logo-facebook',
              family: 'Ionicons',
              color: colors.white,
              size: 20,
            }}
            style={styles.facebookButton}
            textStyle={styles.facebookButtonText}
          /> */}

            <AppText style={styles.noAccountText}>Don't have an account?</AppText>

            <CustomButton
              title="Sign up"
              onPress={() => navigation.navigate(stackRoutes.SignUp)}
              style={styles.signupButton}
              textStyle={styles.signupButtonText}
            />

            <TouchableOpacity
              style={styles.skipBtn}
              onPress={() => navigation.replace(stackRoutes.TabNavigator)}
            >
              <AppText style={styles.skipText}>Skip For Now</AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(24),
  },
  logoHeaderContainer: {
    marginTop: 20,
  },
  mainHeading: {
    fontSize: 36,
    color: colors.black,
    marginTop: correctSize(48),
    marginBottom: correctSize(4),
    fontFamily: Fonts.InriaSerif_Bold,
    lineHeight: 40,
    textTransform: 'capitalize',
  },
  subHeading: {
    fontSize: 16,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(40),
  },
  inputContainer: {
    marginBottom: correctSize(19),
  },
  passwordInputContainer: {
    marginBottom: correctSize(17),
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
  inputField: {
    fontSize: 16,
    color: colors.black,
  },

  errorText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red,
  },
  forgotPassword: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts.Inter_Medium,
    alignSelf: 'flex-end',
    marginBottom: correctSize(16),
  },
  loginError: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red,
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: correctSize(20),
    marginTop: correctSize(17),
    marginBottom: correctSize(16),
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
  noAccountText: {
    fontSize: 14,
    color: colors.gray_1,
    alignSelf: 'center',
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(6),
  },
  signUpContainer: {
    backgroundColor: colors.lightBlue_1,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 16,
  },
  primaryButtonText: {
    fontFamily: Fonts.Inter_Bold,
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
    flexDirection: 'row', // for icon + text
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
    borderWidth: 0,
    paddingVertical: 14,
    marginBottom: 28,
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

  signupButton: {
    backgroundColor: colors.lightBlue_1,
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: correctSize(16),
  },
  signupButtonText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 16,
    color: colors.black_1,
    textTransform: 'none',
    textAlign: 'center',
  },
  skipBtn: {
    marginBottom: correctSize(30),
  },
  skipText: {
    fontSize: 16,
    color: colors.darkgray_1,
    fontFamily: Fonts.Inter_SemiBold,
    textAlign: 'center',
  },
});

// const handleLogin = () => {
//     const trimmedEmail = email.trim();
//     if (trimmedEmail.length === 0) {
//         return setEmailError('Please Enter Email*');
//     }
//     if (!password) {
//         return setPasswordError('Please Enter Password*');
//     }

//     setLoading(true);
//     const payload = {
//         email: trimmedEmail.toLowerCase(),
//         password: password,
//     };

//     LoginUser({
//         payload: payload,
//         resolve: async (res: any) => {
//             console.log(res);

//             await AsyncStorage.setItem('isAuth', res?.data?.token);
//             await dispatch(fetchUserProfile() as any);
//             setEmail('')
//             setPassword('')
//             setLoading(false);
//         },
//         reject: (err: any) => {
//             Toast.show({
//                 type: 'error',
//                 text1: 'Error',
//                 text2: err.message,
//             })
//             setLoading(false);
//             setLoginError(err.message)
//             console.log('error=======>>>>>', err);
//         },
//     });
// }
