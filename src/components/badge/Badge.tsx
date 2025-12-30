import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from '../text/CustomText'
import { Fonts } from '../../assets/fonts'
import { colors } from '../../utils/colors'

export default function Badge({bgColor, title, titleColor, titleFamily}:any) {
    return (
        <View style={[styles.container,{backgroundColor: bgColor}]}>
            <CustomText
                label={title}
                fontSize={12}
                fontFamily={titleFamily || Fonts.Inter_Regular}
                color={titleColor || colors.gray_4}
                alignSelf={'center'}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container :{
        alignItems:'center',
        paddingHorizontal:10,
        paddingVertical:5,
        borderRadius:20
    }
})