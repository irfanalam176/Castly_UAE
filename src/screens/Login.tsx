import {
  Alert,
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
import { useDispatch } from 'react-redux';
import { setLoggedIn, setUserData } from '../redux/reducers/userSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { inputIcons } from '../utils/iconConfig';
import {
  useLoginUserMutation,
  useGoogleSigninMutation,
} from '../services/authApi';
import { correctSize } from '../utils';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useLazyGetPortfolioQuery } from '../services/profileAPI';
import { setUserProfileDataFromApi } from '../redux/reducers/userDataSlice';
import { useNavigation } from '@react-navigation/native';
import { AuthProps } from '../navigation/navigationTypes';

export default function Login() {
  const navigation = useNavigation<AuthProps>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [getPortfolio] = useLazyGetPortfolioQuery();

  const dispatch = useDispatch();
  const [loginUser, { isLoading: isLoginLoading, error, data }] =
    useLoginUserMutation();
  const [googleSignin, { isLoading: isGoogleLoading, isSuccess }] =
    useGoogleSigninMutation();

  const handleLogin = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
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
    const payload = {
      email: trimmedEmail.toLowerCase(),
      password,
    };
    try {
      const res: any = await loginUser(payload).unwrap();
      const token = res?.data?.token || res?.token;
      if (!token) {
        throw new Error('Token not found');
      }
      await AsyncStorage.setItem('isAuth', token);
      dispatch(setUserData(res?.data?.user));
      dispatch(setLoggedIn(true));
      dispatch(setUserProfileDataFromApi(res?.data?.user));
      setEmail('');
      setPassword('');
    } catch (err: any) {
      console.log('API Error:', err);
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: err?.data?.message || err?.error || err.message,
      });
    }
  };

  // google login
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

  return (
    <ScreenWrapper>
      <ScrollView
        style={styles.logoHeaderContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.body}>
          <LogoHeader showClose={false} />
          <Text style={styles.mainHeading}>Welcome back</Text>
          <Text style={styles.subHeading}>
            Log in to discover your next role.
          </Text>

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
              setEmailError('');
              // setLoginError('')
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
            onChangeText={val => {
              setPassword(val);
              setPasswordError('');
              // setLoginError('')
            }}
            secureTextEntry={true}
            placeholder="••••••••"
            errorMessage={passwordError}
            errorStyle={styles.errorText}
            placeholderTextColor={colors.gray_2}
            keyboardType="default"
          />

          <Text
            style={styles.forgotPassword}
            onPress={() => {
              navigation.navigate(stackRoutes.EmailVerification);
            }}
          >
            Forgot Password?
          </Text>

          <CustomButton
            title="Login to Castly"
            onPress={handleLogin}
            loading={isLoginLoading}
            disabled={isLoginLoading}
            style={styles.primaryButton}
            textStyle={styles.primaryButtonText}
          />
          {error && (
            <Text style={styles.loginError}>
              {('data' in error && (error.data as any)?.message) ||
                'Login failed'}
            </Text>
          )}

          <View style={styles.lineContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>

          {/* <CustomButton
            title="Continue with Phone Number"
            disabled
            style={styles.outlineButton}
            textStyle={styles.outlineButtonText}
          /> */}

          <CustomButton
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
          />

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

          <Text style={styles.noAccountText}>Don't have an account?</Text>

          <CustomButton
            title="Sign up"
            onPress={() => navigation.navigate(stackRoutes.SignUp)}
            style={styles.signupButton}
            textStyle={styles.signupButtonText}
          />
        </View>
      </ScrollView>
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
    marginBottom: 28,
  },
  signupButtonText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 16,
    color: colors.black_1,
    textTransform: 'none',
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
