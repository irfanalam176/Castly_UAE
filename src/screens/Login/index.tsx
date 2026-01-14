import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import ScreenWrapper from '../../components/layout/ScreenWrapper'
import LogoHeader from '../../components/logoHeader/LogoHeader'
import { styles } from './style'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import CustomInput from '../../components/textInput/CustomInput'
import CustomText from '../../components/text/CustomText'
import CustomButton from '../../components/button/CustomButton'
import { stackRoutes } from '../../navigation/screenIds'
import { LoginUser } from '../../api/AuthSection'
import { useDispatch } from 'react-redux'
import { fetchUserProfile } from '../../redux/reducers/userSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Toast from 'react-native-toast-message'
// import { ROUTES } from '../../services/routes'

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
            marginBottom: 19,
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
            marginBottom: 17,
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
                // setEmail('')
                // setPassword('')
                // dispatch(setLoggedIn(false));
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
                    <CustomText
                        label={'Welcome back'}
                        fontSize={36}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Log in to discover your next role.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={40}
                    />
                    {inputArrayData.map(item => {
                        return (
                            <CustomInput
                                withLabel={item.label}
                                leftIcon={true}
                                iconName={item.iconName}
                                iconFamily={item?.iconFamily}
                                iconColor={colors.gray_2}
                                iconSize={20}
                                fontSize={14}
                                color={colors.white}
                                inputColor={colors.white}
                                labelFontFamily={Fonts.Inter_Medium}
                                labelMarginBottom={4}
                                marginBottom={item.marginBottom}
                                key={item.id}
                                height={56}
                                borderColor={colors?.gray}
                                borderRadius={12}
                                backgroundColor={colors.white}
                                value={item.value}
                                onChangeText={item.onChange}
                                secureTextEntry={item.secureText}
                                placeholder={item.placeHolder}
                                errorMessage={item?.errorMessage}
                                borderWidth={2}
                                placeholderTextColor={colors?.gray_2}
                                paddingHorizontal={16}
                                keyboardType={item.keyboardType}
                                autoCapitalize={item.autoCapitalize}
                            />
                        );
                    })}
                    <CustomText
                        label={'Forgot Password?'}
                        fontSize={14}
                        color={colors.gray} //black_1
                        fontFamily={Fonts.Inter_Medium}
                        alignSelf={'flex-end'}
                        marginBottom={16}
                    />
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
                    <CustomText
                        label={loginError}
                        fontSize={10}
                        fontFamily={Fonts.Inter_Bold}
                        color={colors.red}
                    />
                    <View style={styles.lineContainer}>
                        <View style={styles.line} />
                        <CustomText
                            label={'OR'}
                            alignSelf={'center'}
                            fontSize={14}
                            color={colors.gray_3}
                            fontFamily={Fonts?.Inter_Medium}
                            marginLeft={16}
                            marginRight={16}
                        />
                        <View style={styles.line} />
                    </View>
                    <CustomButton
                        title={'Continue with Mobile'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderWidth={2}
                        borderRadius={12}
                        textTransform={'none'}
                        marginBottom={17}
                        disabled={true}
                    />
                    {/* <CustomButton
                        title={'Continue with Apple'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderRadius={12}
                        backgroundColor={colors.black}
                        color={colors.white}
                        textTransform={'none'}
                        marginBottom={12}
                        leftIcon={true}
                        iconName={'apple'}
                        iconColor={colors.white}
                        iconFamily={"MaterialIcons"}
                        iconSize={24}
                    /> */}
                    <CustomButton
                        title={'Continue with Google'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderWidth={2}
                        borderRadius={12}
                        textTransform={'none'}
                        marginBottom={12}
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
                        marginBottom={28}
                        leftIcon={true}
                        iconName={'logo-facebook'}
                        iconColor={colors.white}
                        iconFamily={"Ionicons"}
                        iconSize={20}
                        disabled={true}
                    />
                    <CustomText
                        label={"Don't have an account?"}
                        fontSize={14}
                        color={colors.gray_1}
                        alignSelf={'center'}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={6}
                    />
                    <CustomButton
                        title={'Sign up'}
                        fontFamily={Fonts.Inter_SemiBold}
                        fontSize={16}
                        borderRadius={12}
                        backgroundColor={colors.lightBlue_1}
                        textTransform={'none'}
                        marginBottom={28}
                        color={colors.black_1}
                        disabled={false}
                        onPress={() => navigation.navigate(stackRoutes.SignUp)}
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}