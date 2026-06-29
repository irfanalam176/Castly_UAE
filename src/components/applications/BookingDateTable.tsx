import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { colors } from '../../utils/colors'
import { correctSize } from '../../utils'
import { Fonts } from '../../assets/fonts'
import AppText from '../common/AppText'


interface BookingDateTableProps{
    date?:string,
    time?:string,
    duration?:string
}

const BookingDateTable = ({date,time,duration}:BookingDateTableProps) => {
  return (
    <View>

      <View style={styles.row}>
        <AppText style={styles.label}>Shoot Date</AppText>
        <AppText style={styles.value}>{date}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Time Slot</AppText>
        <AppText style={styles.value}>{time}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Duration</AppText>
        <AppText style={styles.value}>{duration}</AppText>
      </View>

    </View>
  )
}

export default BookingDateTable

const styles = StyleSheet.create({
    row:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
        paddingVertical:correctSize(12),
        borderBottomWidth:1,
        borderBottomColor:colors.white_1
    },
    label:{
        fontSize:14,
        fontFamily:Fonts.Inter_Regular,
        color:colors.gray_1
    },
    value:{
        fontSize:14,
        fontFamily:Fonts.Inter_SemiBold,
        color:colors.darkgray_1

    }
})