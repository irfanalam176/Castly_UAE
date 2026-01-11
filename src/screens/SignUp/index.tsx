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
import { btmContainer } from '../../utils/layout'
import { Registration } from '../../api/AuthSection';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Toast from 'react-native-toast-message'
import { font } from '../../utils/font'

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
            },
            secureText: true,
            marginBottom: 6,
            placeHolder: 'Create a strong password',
            errorMessage: passwordError,
            iconName: 'lock',
            iconFamily: 'FontAwesome',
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
                // setEmail('')
                // setPassword('')
                setLoading(false);
                console.log('error=======>>>>>', err);
            },
        });
    };

    const handleGoogleSignIn = async () => {
        try {
            await GoogleSignin.hasPlayServices();
            const userInfo = await GoogleSignin.signIn();

            // const token = userInfo.idToken;

            console.log("Google Token:", userInfo);

            // handeleSignUpWithSocial(token, "GOOGLE");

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
                    <CustomText
                        label={'Create Your Account'}
                        fontSize={36}
                        color={colors.black}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginTop={55}
                        lineHeight={40}
                        marginBottom={12}
                    />
                    <CustomText
                        label={'Join Castly and get discovered by top brands in the UAE. No agents, no fees— just direct opportunities.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        lineHeight={30}
                        marginBottom={41}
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
                                keyboardType={item?.keyboardType}
                                autoCapitalize={item?.autoCapitalize}

                            />
                        );
                    })}
                    <CustomText
                        label={'Must be at least 8 characters with letters and numbers'}
                        fontSize={12}
                        fontFamily={Fonts.Inter_Regular}
                        color={colors.gray_4}
                        marginBottom={16}
                        alignSelf={'center'}
                    />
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
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        borderWidth={2}
                        borderRadius={12}
                        textTransform={'none'}
                        marginBottom={16}
                        disabled={true}
                        onPress={() => Alert.alert('This feature will implement later')}
                    />
                    <CustomText
                        label={'Mobile Number'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts?.Inter_Medium}
                        marginBottom={7}
                    />
                    <View style={styles.numberContainer}>
                        <View style={styles.numberFormat}>
                            <CustomText
                                label={'+971'}
                                fontSize={14}
                                color={colors.darkgray_1}
                                fontFamily={Fonts?.Inter_Medium}
                            />
                        </View>
                        <CustomInput
                            leftIcon={true}
                            iconName={'phone-iphone'}
                            iconFamily={'MaterialIcons'}
                            iconColor={colors.gray_3}
                            iconSize={25}
                            fontSize={14}
                            color={colors.white}
                            inputColor={colors.white}
                            height={56}
                            width={'75%'}
                            borderColor={colors?.gray}
                            borderRadius={12}
                            backgroundColor={colors.white}
                            value={mobileNumber}
                            onChangeText={setMobileNumber}
                            placeholder={'50 123 4567'}
                            errorMessage={mobileNumberError}
                            borderWidth={2}
                            placeholderTextColor={colors?.gray_2}
                            paddingHorizontal={16}
                        />
                    </View>
                    <View style={styles.lineContainer}>
                        <View style={styles.line} />
                        <CustomText
                            label={'OR SIGN UP WITH'}
                            alignSelf={'center'}
                            fontSize={14}
                            color={colors.gray_3}
                            fontFamily={Fonts?.Inter_Medium}
                            marginLeft={16}
                            marginRight={16}
                        />
                        <View style={styles.line} />
                    </View>
                    {/* <CustomButton
                        title={'Continue with Apple'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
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
                        onPress={() => Alert.alert('This feature will implement later')}
                    /> */}
                    <CustomButton
                        title={'Continue with Google'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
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
                    // onPress={() => handleGoogleSignIn()}
                    />
                    <CustomButton
                        title={'Continue with Facebook'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        borderRadius={12}
                        backgroundColor={colors.blue}
                        color={colors.white}
                        textTransform={'none'}
                        marginBottom={40}
                        leftIcon={true}
                        iconName={'logo-facebook'}
                        iconColor={colors.white}
                        iconFamily={"Ionicons"}
                        iconSize={20}
                        disabled={true}
                        onPress={() => Alert.alert('This feature will implement later')}
                    />
                    <CustomText
                        label={"By continuing, you agree to Castly's"}
                        fontSize={12}
                        fontFamily={Fonts.Inter_Regular}
                        color={colors.gray_4}
                        alignSelf={'center'}
                        marginBottom={3}
                    />
                    <Text style={{
                        color: colors.purple,
                        textAlign: 'center',
                        ...font(16, 500),
                        marginVertical: 4
                    }}>Terms of Service <Text style={{ color: colors.black_1 }}>and </Text>Privacy Policy</Text>
                </View>
                <View style={btmContainer.bottomContainer}>
                    <CustomText
                        label={"Already have an account?"}
                        fontSize={14}
                        fontFamily={Fonts.Inter_Regular}
                        color={colors.gray_1}
                        alignSelf={'center'}
                    />
                    <TouchableOpacity
                        onPress={() => handleNavigation()}
                    >
                        <CustomText
                            label={'Log In'}
                            fontSize={16}
                            fontFamily={Fonts.Inter_Medium}
                            color={colors.purple}
                            alignSelf={'center'}
                            marginBottom={16}
                            marginTop={6}
                        />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}