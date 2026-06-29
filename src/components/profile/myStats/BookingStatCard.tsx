import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { colors } from '../../../utils/colors'
import { correctSize } from '../../../utils'
import { Fonts } from '../../../assets/fonts'
import AppText from '../../common/AppText'

const BookingStatCard = () => {
  return (
    <View style={styles.container}>
      <AppText style={styles.title}>Booking Statistics</AppText>

      <View style={styles.row}>
            <AppText style={styles.label}>Total Jobs Applied</AppText>
            <AppText style={styles.value}>0</AppText>
      </View>
      <View style={styles.row}>
            <AppText style={styles.label}>Jobs Completed</AppText>
            <AppText style={styles.value}>0</AppText>
      </View>
      <View style={styles.row}>
            <AppText style={styles.label}>Application Rate</AppText>
            <AppText style={styles.value}>0%</AppText>
      </View>
      <View style={styles.row}>
            <AppText style={styles.label}>Avg Match Score</AppText>
            <AppText style={styles.value}>0%</AppText>
      </View>
      <View style={styles.row}>
            <AppText style={styles.label}>Rehire Rate</AppText>
            <AppText style={styles.value}>0%</AppText>
      </View>
      <View style={styles.row}>
            <AppText style={styles.label}>Avg Day Rate</AppText>
            <AppText style={styles.value}>AED 0</AppText>
      </View>
    </View>
  )
}

export default BookingStatCard
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 0.7,
    borderColor: colors.white_1,
    backgroundColor: colors.white,
    marginBottom:correctSize(16)
  },
  title:{
    fontSize:14,
    fontFamily:Fonts.Inter_Bold,
    color:colors.darkgray_1,
    padding:correctSize(16)
  },
  row:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    padding:correctSize(16),
    borderTopColor:colors.lightBlue_5,
    borderTopWidth:0.7
  },
  label:{
    fontFamily:Fonts.Inter_Regular,
    fontSize:13,
    color:colors.gray_4
  },
  value:{
    fontSize:13,
    fontFamily:Fonts.Inter_Bold,
    color:colors.darkgray_1
  }
})