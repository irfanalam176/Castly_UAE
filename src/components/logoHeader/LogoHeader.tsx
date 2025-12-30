import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '../../assets/images'
import CustomText from '../text/CustomText'
import { Fonts } from '../../assets/fonts'
import { colors } from '../../utils/colors'

export default function LogoHeader() {
  return (
    <View>
        <Image source={images.logo} style={styles.imgStyle}/>
    </View>
  )
}

const styles = StyleSheet.create({
    imgStyle:{
        height : 50,
        width: 120,
        resizeMode:'contain'
    }
})
