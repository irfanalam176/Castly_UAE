import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import BuildingIcon from '../vectorIcons/BuildingIcon'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import CalendarFillIcon from '../../assets/svg/Home/CalendarFillIcon'
import ClockIcon from '../../assets/svg/Home/ClockIcon'
import LocationPin from '../../assets/svg/Home/LocationPin'
import LinearGradient from 'react-native-linear-gradient'
import { correctSize } from '../../utils'

const CompanyInfoCard = () => {
  return (
    <View style={styles.container}>
        <LinearGradient colors={[colors.lightBlue_2, colors.lightBlue_4]} style={styles.gradient}>
       <View style={styles.row}>
         <View style={styles.iconContainer}>
            <BuildingIcon/>
        </View>
      <View>
          <Text style={styles.title}>
            Luxury Fashion Campaign
        </Text>
       <View style={styles.locationRow}>
        <LocationPin/>
        <Text style={styles.locationText}>Dubai Marina</Text>
       </View>
       <Text style={styles.description}>Premium Fashion Brand</Text>
      </View>
       </View>
       <View style={styles.divider}/>

   <View style={styles.dateContainer}>
        <View style={styles.dateRow}>
        <CalendarFillIcon/>
        <Text style={styles.dateStyle}>Dec 20, 2024</Text>
       </View>

       <View style={styles.dateRow}>
        <ClockIcon/>
        <Text style={styles.dateStyle}>9:00 AM - 5:00 PM</Text>
       </View>
   </View>

    </LinearGradient>
    </View>
  )
}

export default CompanyInfoCard

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.lightBlue_3,
        backgroundColor: 'transparent',
        overflow: 'hidden', // 👈 ADD THIS - clips the gradient to border radius
    },
    gradient: {
        borderRadius: 16,
        padding: correctSize(21),
    },
    row:{
        flexDirection:'row',   
        gap:16,
    },
    locationRow:{
        flexDirection:'row',   
        alignItems:'center',
        gap:6,
    },
    locationText:{
        fontSize:12,
        fontFamily:Fonts.Inter_Regular,
        color:colors.gray_4,
    },
    iconContainer:{
        width:64,
        height:64,
        borderRadius:12,
        elevation:3,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:colors.white,
    },
    title:{
        fontSize:18,
        fontFamily:Fonts.InriaSerif_Bold,
        lineHeight:28,
        color:colors.darkgray_1,
        width:'70%',
    },
    description:{
        fontSize:14,
        fontFamily:Fonts.Inter_Regular,
        color:colors.gray_1,
    },
    dateStyle:{
        fontSize:14,
        fontFamily:Fonts.Inter_Bold,
        color:colors.darkgray,
    },
    dateRow:{
        flexDirection:'row',
        alignItems:'center',
        gap:6,
    },
    dateContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
    },
    divider:{
        marginVertical:correctSize(16),
        height:1,
        backgroundColor:colors.lightBlue_3,
    }
})