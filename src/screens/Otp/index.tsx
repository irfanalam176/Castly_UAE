import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ScreenWrapper from '../../components/layout/ScreenWrapper'
import LogoHeader from '../../components/logoHeader/LogoHeader'
import {styles} from './style'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import CustomInput from '../../components/textInput/CustomInput'
import CustomText from '../../components/text/CustomText'

export default function Otp() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
     const [emailError, setEmailError] = useState('')
       const [passwordError, setPasswordError] = useState('')
    const inputArrayData = [
    {
      id: 1,
      label: 'Email',
      value: email,
      onChange: (val:any) => {
        setEmail(val);
        setEmailError('');
      },
      marginBottom: 19,
      placeHolder: 'you@example.com',
      errorMessage: emailError,
    },
    {
      id: 2,
      label: 'Password',
      value: password,
      onChange: (val:any) => {
        setPassword(val);
        setPasswordError('');
      },
      secureText: true,
      marginBottom: 17,
      placeHolder: 'Password',
      errorMessage: passwordError,
    },
  ];
  return (
   <ScreenWrapper pH={24}>
    <View style={styles.logoHeaderContainer}>
    <LogoHeader/>
    <CustomText
    label={'Verify Your Number'}
    fontSize={36}
    color={colors.black}
    lineHeight={30}
    />
    <CustomText
    label={"We've sent a 6-digit code to"}
    fontSize={16}
    color={colors.gray_1}
    lineHeight={30}
    />
    {inputArrayData.map(item => {
        return (
          <CustomInput
            withLabel={item.label}
            fontSize={14}
            color={colors.white}
            inputColor={colors.white}
            labelFontFamily={Fonts.Poppins_Bold}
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
            placeholderTextColor={colors?.gray}
          />
        );
      })}
    </View>
   </ScreenWrapper>
  )
}