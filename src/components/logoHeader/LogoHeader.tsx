import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import { images } from '../../assets/images'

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
