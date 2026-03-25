import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenWrapper from '../../../components/layout/ScreenWrapper'
import { colors } from '../../../utils/colors'
import ApplicationHeaderCard from '../../../components/applications/ApplicationHeaderCard'
import ApplicationDetailCard from '../../../components/applications/ApplicationDetailCard'
import PaymentDurationCard from '../../../components/applications/PaymentDurationCard'
import { correctSize } from '../../../utils'
import ApplicationInfoCard from '../../../components/applications/ApplicationInfoCard'
import LocationCard from '../../../components/applications/LocationCard'
import { Fonts } from '../../../assets/fonts'
import ShootScheduleCard from '../../../components/applications/ShootScheduleCard'
import CompensationCard from '../../../components/applications/CompensationCard'
import RequirementsCard from '../../../components/applications/RequirementsCard'

interface ApplyJobScreenProps {
    route: any,
    navigation: any
}
export default function ApplyJobScreen({ route, navigation }: ApplyJobScreenProps) {
    const { item } = route.params || {};
    return (
        <ScreenWrapper backgroundColor={colors.lightBlue_5}>
            <ApplicationHeaderCard item={item} onBookmark={() => console.log('Bookmark', item.id)} navigation={navigation} />
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <ApplicationDetailCard item={item} />
                <PaymentDurationCard item={item} />
                <ApplicationInfoCard heading='Location'>
                    <LocationCard location={item.location} locationDetail={item.locationDetail} country={item.country} parking={item.parking} />
                </ApplicationInfoCard>
                {/* <ApplicationInfoCard heading='Shoot Schedule'>
                    <ShootScheduleCard item={item} />
                </ApplicationInfoCard> */}
                <ApplicationInfoCard heading='Compensation'>
                    <CompensationCard item={item} />
                </ApplicationInfoCard>
                <ApplicationInfoCard heading='About This Job'>
                    <View>
                        <Text style={styles.jobDescription}>{item.aboutJob}</Text>
                    </View>
                </ApplicationInfoCard>
                {/* <ApplicationInfoCard heading='Requirements'>
                    <RequirementsCard item={item} />
                </ApplicationInfoCard> */}

            </ScrollView>
        </ScreenWrapper>
    )
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: correctSize(16)
    },
    jobDescription: {
        fontFamily: Fonts.Inter_Regular,
        fontSize: 13,
        color: colors.darkgray,
        lineHeight: 21
    }
})