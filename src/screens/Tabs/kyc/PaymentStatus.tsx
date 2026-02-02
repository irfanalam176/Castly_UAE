import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import ScreenWrapper from '../../../components/layout/ScreenWrapper'
import NavBar from '../../../components/comman/NavBar'
import VerticalDots from '../../../assets/svg/applications/VerticalDots'
import { colors } from '../../../utils/colors'
import { correctSize } from '../../../utils'
import ActivePaymentCard from '../../../components/kyc/ActivePaymentCard'
import PendingPaymentCard from '../../../components/kyc/PendingPaymentCard'

const PaymentStatus = () => {
  return (
    <ScreenWrapper>
         <NavBar
        title="Payment Status"
        hideLeftIcon={false}
        showRightIcon={true}
        svgIcon={<VerticalDots />}
        rightIconColor={colors.black}
        rightButtonColor={colors.white_1}
        leftButtonColor={colors.white_1}
        leftIconColor={colors.darkgray_1}
        border={false}
        bgColor={colors.white}
        titleColor={colors.darkgray_1}
        onRightPress={() => {}}
      />

    <ScrollView contentContainerStyle={styles.body}>
        
        <View style={styles.container}>
            <ActivePaymentCard
                title='Escrow Amount'
                amount='2,500'
                JobReference='#CAS-2847'
                brand='Luxury Fashion Co.'
                date='Dec 10, 2024'
                expectedRelease='Dec 15, 2024'
            />

            <PendingPaymentCard
            
            />    

        </View>

    </ScrollView>
    </ScreenWrapper>
  )
}

export default PaymentStatus
const styles = StyleSheet.create({
    body:{
        flexGrow:1,
        backgroundColor:colors.lightBlue_5
    },
    container:{
        padding:correctSize(24)
    }

})