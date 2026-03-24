import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { Fonts } from '../../../assets/fonts'
import { colors } from '../../../utils/colors'
import { correctSize } from '../../../utils'
import CustomInput from '../../common/CustomInput'
import AtTheRateIcon from '../../../assets/svg/Profile/AtTheRateIcon'

const EditSocailMedia = () => {
  return (
    <View>
      <Text style={styles.title}>Social Media</Text>
       <CustomInput
        label="Instagram"
        inputContainerStyle={styles.input}
        inputStyle={styles.inputText}
        labelStyle={styles.inputLabel}
        leftSvgIcon={<AtTheRateIcon />}
        placeholder='@handle'
        placeholderTextColor={colors.gray_7}
      />
       <CustomInput
        label="TikTok"
        inputContainerStyle={styles.input}
        inputStyle={styles.inputText}
        labelStyle={styles.inputLabel}
        leftSvgIcon={<AtTheRateIcon />}
          placeholder='@handle'
        placeholderTextColor={colors.gray_7}
      />
    </View>
  )
}

export default EditSocailMedia
const styles = StyleSheet.create({
  title: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: correctSize(13),
  },
  input: {
    backgroundColor: colors.lightBlue_5,
    height: correctSize(41),
    paddingLeft: correctSize(12),
    marginBottom: correctSize(13),
  },
  inputText: {
    color: colors.gray_7,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
  },
  inputLabel: {
    fontSize: 10,
    fontFamily: Fonts.Inter_SemiBold,
    textTransform: 'uppercase',
    color: colors.gray_3,
    marginBottom: correctSize(5),
  }})