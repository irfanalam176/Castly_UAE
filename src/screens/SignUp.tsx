import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import ScreenWrapper from '../components/layout/ScreenWrapper'
import LogoHeader from '../components/comman/LogoHeader'
import { colors } from '../utils/colors'
import { Fonts } from '../assets/fonts'
import CustomInput from '../components/comman/CustomInput'
import CustomButton from '../components/comman/CustomButton'
import { stackRoutes } from '../navigation/screenIds'
import { btmContainer } from '../utils/layout'
import { Registration } from '../api/AuthSection';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Toast from 'react-native-toast-message'
import { font } from '../utils/font'
import { inputIcons } from '../utils/iconConfig'
import { correctSize } from '../utils'

export default function SignUp({ navigation }: any) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [mobileNumber, setMobileNumber] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [mobileNumberError, setMobileNumberError] = useState('')
    const [loading, setLoading] = useState(false)
    
    const ValidateEmail = (mail: any) => {
        const regex =
            /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
        if (regex.test(mail)) {
            return true;
        } else {
            return false;
        }
    }
    
    const validatePassword = (pass: string) => {
        const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        return regex.test(pass);
    };
    
    const inputArrayData = [
        {
            id: 1,
            label: 'Email',
            value: email,
            onChange: (val: any) => {
                setEmail(val);
                setEmailError('');
            },
            placeHolder: 'you@example.com',
            errorMessage: emailError,
            keyboardType: 'email-address',
            autoCapitalize: 'none'
        },
        {
            id: 2,
            label: 'Password',
            value: password,
            onChange: (val: any) => {
                setPassword(val);
                setPasswordError('');
            },
            secureText: true,
            placeHolder: 'Create a strong password',
            errorMessage: passwordError,
            keyboardType: 'default'
        },
    ];


    const handeleSignUp = async (provider: any) => {
        const trimmedEmail = email.trim();
        if (trimmedEmail.length === 0) {
            return setEmailError('Please Enter Email*');
        }
        if (!password) {
            return setPasswordError('Please Enter Password*');
        }
        if (!ValidateEmail(trimmedEmail)) {
            return setEmailError('*Invalid email');
        }
        if (!validatePassword(password)) {
            return setPasswordError('Password must be at least 8 characters with letters and numbers')
        }

        setLoading(true);
        const payload = {
            email: trimmedEmail.toLowerCase(),
            password: password,
            role: "TALENT",
            provider: provider //"EMAIL"
        };

        Registration({
            payload: payload,
            resolve: async (res: any) => {
                Toast.show({
                    type: 'success',
                    text1: res?.data?.message || 'Please check your email',
                });
                setTimeout(() => {
                    navigation.navigate(stackRoutes.Login)
                    setEmail('')
                    setPassword('')
                    setLoading(false);
                }, 200);

            },
            reject: (err: any) => {
                Toast.show({
                    type: 'error',
                    text1: err?.message || 'Something went wrong',
                });
                setLoading(false);
                console.log('error=======>>>>>', err);
            },
        });
    };

    const handleGoogleSignIn = async () => {
        try {
            await GoogleSignin.hasPlayServices();
            const userInfo = await GoogleSignin.signIn();
            console.log("Google Token:", userInfo);
        } catch (error) {
            console.log("Google Login Error:", error);
        }
    };

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.Login)
    }
    
    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <Text style={styles.mainHeading}>Create Your Account</Text>
                    <Text style={styles.subHeading}>Join Castly and get discovered by top brands in the UAE. No agents, no fees— just direct opportunities.</Text>
                    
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
                    
                    <Text style={styles.passwordHint}>Must be at least 8 characters with letters and numbers</Text>
                    
                    <CustomButton
                        title={'Continue with Email'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        onPress={() => handeleSignUp('EMAIL')}
                        loading={loading}
                    />
                    
                    <View style={styles.lineContainer}>
                        <View style={styles.line} />
                        <Text style={styles.orText}>OR</Text>
                        <View style={styles.line} />
                    </View>
                    
                    <CustomButton
                        title={'Continue with Mobile'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        borderWidth={2}
                        borderRadius={12}
                        textTransform={'none'}
                        marginBottom={correctSize(16)}
                        disabled={true}
                        onPress={() => Alert.alert('This feature will implement later')}
                    />
                    
                    <Text style={styles.mobileLabel}>Mobile Number</Text>
                    
                    <View style={styles.numberContainer}>
                        <View style={styles.numberFormat}>
                            <Text style={styles.countryCode}>+971</Text>
                        </View>
                        
                        <CustomInput
                            leftIcon={inputIcons.phone}
                            containerStyle={styles.mobileInputContainer}
                            inputContainerStyle={[styles.inputFieldContainer, styles.mobileInputField]}
                            inputStyle={styles.inputField}
                            value={mobileNumber}
                            onChangeText={setMobileNumber}
                            placeholder={'50 123 4567'}
                            errorMessage={mobileNumberError}
                            errorStyle={styles.errorText}
                            placeholderTextColor={colors.gray_2}
                        />
                    </View>
                    
                    <View style={styles.lineContainer}>
                        <View style={styles.line} />
                        <Text style={styles.orSignUpText}>OR SIGN UP WITH</Text>
                        <View style={styles.line} />
                    </View>
                    
                    <CustomButton
                        title={'Continue with Google'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        borderWidth={2}
                        borderRadius={12}
                        textTransform={'none'}
                        marginBottom={correctSize(12)}
                        leftIcon={true}
                        iconName={'google'}
                        iconColor={colors.black}
                        iconFamily={"FontAwesome"}
                        iconSize={20}
                        disabled={true}
                    />
                    
                    <CustomButton
                        title={'Continue with Facebook'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        borderRadius={12}
                        backgroundColor={colors.blue}
                        color={colors.white}
                        textTransform={'none'}
                        marginBottom={correctSize(40)}
                        leftIcon={true}
                        iconName={'logo-facebook'}
                        iconColor={colors.white}
                        iconFamily={"Ionicons"}
                        iconSize={20}
                        disabled={true}
                        onPress={() => Alert.alert('This feature will implement later')}
                    />
                    
                    <Text style={styles.agreementText}>By continuing, you agree to Castly's</Text>
                    <Text style={styles.termsText}>Terms of Service <Text style={styles.andText}>and </Text>Privacy Policy</Text>
                </View>
                
                <View style={btmContainer.bottomContainer}>
                    <Text style={styles.haveAccountText}>Already have an account?</Text>
                    <TouchableOpacity onPress={() => handleNavigation()}>
                        <Text style={styles.loginLink}>Log In</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 24
  },
  logoHeaderContainer: {
    marginTop: correctSize(20)
  },
  mainHeading: {
    fontSize: 36,
    color: colors.black,
    fontFamily: Fonts.InriaSerif_Bold,
    marginTop: correctSize(55),
    lineHeight: 40,
    marginBottom: correctSize(12)
  },
  subHeading: {
    fontSize: 16,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    lineHeight: 30,
    marginBottom: correctSize(41)
  },
  // Input Styles
  emailInputContainer: {
    marginBottom: correctSize(19)
  },
  passwordInputContainer: {
    marginBottom: correctSize(6)
  },
  mobileInputContainer: {
    width: '75%'
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Medium,
    marginBottom: correctSize(4),
    color: colors.black
  },
  inputFieldContainer: {
    height: 56,
    borderColor: colors.gray,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 2,
    paddingHorizontal: 16
  },
  mobileInputField: {
    width: '100%'
  },
  inputField: {
    fontSize: 16,
    color: colors.black
  },

  // Error Styles
  errorText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red
  },
  // Other Styles
  passwordHint: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    marginBottom: correctSize(20),
    alignSelf: 'center'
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
    flex: 1
  },
  orText: {
    alignSelf: 'center',
    fontSize: 14,
    color: colors.gray_3,
    fontFamily: Fonts?.Inter_Medium,
    marginLeft: correctSize(16),
    marginRight: correctSize(16)
  },
  mobileLabel: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts?.Inter_Medium,
    marginBottom: correctSize(7)
  },
  numberContainer:{
    flexDirection:'row'
  },
  numberFormat:{
    height:56,
    alignItems:'center',
    justifyContent:'center',
    paddingHorizontal:20,
    borderWidth:2,
    borderColor: colors.gray,
    borderRadius:12,
    marginEnd:correctSize(10)
  },
  countryCode: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts?.Inter_Medium
  },
  orSignUpText: {
    alignSelf: 'center',
    fontSize: 14,
    color: colors.gray_3,
    fontFamily: Fonts?.Inter_Medium,
    marginLeft: correctSize(16),
    marginRight: correctSize(16)
  },
  agreementText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    alignSelf: 'center',
    marginBottom: correctSize(3)
  },
  termsText: {
    color: colors.purple,
    textAlign: 'center',
    ...font(16, 500),
    marginVertical: correctSize(4)
  },
  andText: {
    color: colors.black_1
  },
  haveAccountText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    alignSelf: 'center'
  },
  loginLink: {
    fontSize: 16,
    fontFamily: Fonts.Inter_Medium,
    color: colors.purple,
    alignSelf: 'center',
    marginBottom: correctSize(16),
    marginTop: correctSize(6)
  }
})