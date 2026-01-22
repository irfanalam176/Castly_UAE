import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ScreenWrapper from '../components/layout/ScreenWrapper'
import LogoHeader from '../components/comman/LogoHeader'
import { colors } from '../utils/colors'
import { Fonts } from '../assets/fonts'
import CustomInput from '../components/comman/CustomInput'
import { correctSize } from '../utils'

export default function Otp() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    
    return (
        <ScreenWrapper>
            <View style={styles.logoHeaderContainer}>
                <LogoHeader />
                <Text style={styles.titleText}>Verify Your Number</Text>
                <Text style={styles.subtitleText}>We've sent a 6-digit code to</Text>
                
                {/* Email Input */}
                <CustomInput
                    label="Email"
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
                    placeholderTextColor={colors.gray}
                />
                
                {/* Password Input */}
                <CustomInput
                    label="Password"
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
                    placeholder="Password"
                    errorMessage={passwordError}
                    errorStyle={styles.errorText}
                    placeholderTextColor={colors.gray}
                />
            </View>
        </ScreenWrapper>
    )
}

const styles = StyleSheet.create({
    logoHeaderContainer: {
        marginTop: correctSize(20)
    },
    titleText: {
        fontSize: 36,
        color: colors.black,
        lineHeight: 30,
        fontFamily: Fonts.Poppins_Bold
    },
    subtitleText: {
        fontSize: 16,
        color: colors.gray_1,
        lineHeight: 30,
        fontFamily: Fonts.Poppins_Regular,
        marginBottom: correctSize(40)
    },
    // Input Styles
    emailInputContainer: {
        marginBottom: correctSize(19)
    },
    passwordInputContainer: {
        marginBottom: correctSize(17)
    },
    inputLabel: {
        fontSize: 14,
        fontFamily: Fonts.Poppins_Bold,
        marginBottom: correctSize(4),
        color: colors.black
    },
    inputFieldContainer: {
        height: 56,
        borderColor: colors.gray,
        borderRadius: 12,
        backgroundColor: colors.white,
        borderWidth: 2,
        paddingHorizontal: correctSize(16)
    },
    inputField: {
        fontSize: 16,
        color: colors.black
    },
    errorText: {
        fontSize: 10,
        fontFamily: Fonts.Poppins_Bold,
        color: colors.red
    }
})