import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import ScreenWrapper from '../components/layout/ScreenWrapper'
import LogoHeader from '../components/comman/LogoHeader'
import { colors } from '../utils/colors'
import { Fonts } from '../assets/fonts'
import CustomInput from '../components/comman/CustomInput'
import CustomButton from '../components/comman/CustomButton'
import { stackRoutes } from '../navigation/screenIds'
import { LoginUser } from '../api/AuthSection'
import { useDispatch } from 'react-redux'
import { fetchUserProfile } from '../redux/reducers/userSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Toast from 'react-native-toast-message'
import { inputIcons } from '../utils/iconConfig'
import { correctSize } from '../utils'

export default function Login({ navigation }: any) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [loading, setLoading] = useState(false)
    const [loginError, setLoginError] = useState('')
    const dispatch = useDispatch()
    
    const inputArrayData = [
        {
            id: 1,
            label: 'Email',
            value: email,
            onChange: (val: any) => {
                setEmail(val);
                setEmailError('');
                setLoginError('')
            },
            placeHolder: 'you@example.com',
            errorMessage: emailError,
            iconName: 'email',
            iconFamily: 'MaterialIcons',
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
                setLoginError('')
            },
            secureText: true,
            placeHolder: '••••••••',
            errorMessage: passwordError,
            iconName: 'lock',
            iconFamily: 'FontAwesome',
            keyboardType: 'default'
        },
    ];

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.SignUp)
    }

    const handleLogin = () => {
        const trimmedEmail = email.trim();
        if (trimmedEmail.length === 0) {
            return setEmailError('Please Enter Email*');
        }
        if (!password) {
            return setPasswordError('Please Enter Password*');
        }

        setLoading(true);
        const payload = {
            email: trimmedEmail.toLowerCase(),
            password: password,
        };

        LoginUser({
            payload: payload,
            resolve: async (res: any) => {
                console.log(res);
                
                await AsyncStorage.setItem('isAuth', res?.data?.token);
                await dispatch(fetchUserProfile() as any);
                setEmail('')
                setPassword('')
                setLoading(false);
            },
            reject: (err: any) => {
                Toast.show({
                    type: 'error',
                    text1: 'Error',
                    text2: err.message,
                })
                setLoading(false);
                setLoginError(err.message)
                console.log('error=======>>>>>', err);
            },
        });
    }
    
    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader showClose={false} />
                    <Text style={styles.mainHeading}>Welcome back</Text>
                    <Text style={styles.subHeading}>Log in to discover your next role.</Text>
                    
                    {/* Email Input */}
                    <CustomInput
                        label="Email"
                        leftIcon={inputIcons.email}
                        containerStyle={styles.inputContainer}
                        labelStyle={styles.inputLabel}
                        inputContainerStyle={styles.inputFieldContainer}
                        inputStyle={styles.inputField}
                        value={email}
                        onChangeText={(val) => {
                            setEmail(val);
                            setEmailError('');
                            setLoginError('')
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
                        onChangeText={(val) => {
                            setPassword(val);
                            setPasswordError('');
                            setLoginError('')
                        }}
                        secureTextEntry={true}
                        placeholder="••••••••"
                        errorMessage={passwordError}
                        errorStyle={styles.errorText}
                        placeholderTextColor={colors.gray_2}
                        keyboardType="default"
                    />
                    
                    <Text style={styles.forgotPassword}>Forgot Password?</Text>
                    
                    <CustomButton
                        title={'Login to Castly'}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        fontFamily={Fonts.Inter_Bold}
                        fontSize={16}
                        onPress={handleLogin}
                        loading={loading}
                    />
                    
                    <Text style={styles.loginError}>{loginError}</Text>
                    
                    <View style={styles.lineContainer}>
                        <View style={styles.line} />
                        <Text style={styles.orText}>OR</Text>
                        <View style={styles.line} />
                    </View>
                    
                    <CustomButton
                        title={'Continue with Mobile'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderWidth={2}
                        borderRadius={12}
                        textTransform={'none'}
                        marginBottom={correctSize(17)}
                        disabled={true}
                    />
                    
                    <CustomButton
                        title={'Continue with Google'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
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
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderRadius={12}
                        backgroundColor={colors.blue}
                        color={colors.white}
                        textTransform={'none'}
                        marginBottom={correctSize(28)}
                        leftIcon={true}
                        iconName={'logo-facebook'}
                        iconColor={colors.white}
                        iconFamily={"Ionicons"}
                        iconSize={20}
                        disabled={true}
                    />
                    
                    <Text style={styles.noAccountText}>Don't have an account?</Text>
                    
                    <CustomButton
                        title={'Sign up'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderRadius={12}
                        backgroundColor={colors.lightBlue_1}
                        textTransform={'none'}
                        marginBottom={correctSize(28)}
                        color={colors.black_1}
                        disabled={false}
                        onPress={() => navigation.navigate(stackRoutes.SignUp)}
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}

const styles = StyleSheet.create({
  body:{
    paddingHorizontal:correctSize(24)
  },
  logoHeaderContainer:{
    marginTop:correctSize(20)
  },
  mainHeading: {
    fontSize: 36,
    color: colors.black,
    marginTop: correctSize(48),
    marginBottom: correctSize(4),
    fontFamily: Fonts.InriaSerif_Bold,
    lineHeight: 40,
    textTransform: 'capitalize'
  },
  subHeading: {
    fontSize: 16,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(40)
  },
  inputContainer: {
    marginBottom: correctSize(19)
  },
  passwordInputContainer: {
    marginBottom: correctSize(17)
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
  inputField: {
    fontSize: 16,
    color: colors.black
  },

  errorText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red
  },
  forgotPassword: {
    fontSize: 14,
    color: colors.gray,
    fontFamily: Fonts.Inter_Medium,
    alignSelf: 'flex-end',
    marginBottom: correctSize(16)
  },
  loginError: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.red
  },
  lineContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginHorizontal:correctSize(20),
    marginTop:correctSize(17),
    marginBottom:correctSize(16)
  },
  line:{
    height:1,
    borderWidth:1,
    borderColor: colors.gray,
    flex:1
  },
  orText: {
    alignSelf: 'center',
    fontSize: 14,
    color: colors.gray_3,
    fontFamily: Fonts?.Inter_Medium,
    marginLeft: correctSize(16),
    marginRight: correctSize(16)
  },
  noAccountText: {
    fontSize: 14,
    color: colors.gray_1,
    alignSelf: 'center',
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(6)
  },
  signUpContainer:{
    backgroundColor: colors.lightBlue_1
  }
})