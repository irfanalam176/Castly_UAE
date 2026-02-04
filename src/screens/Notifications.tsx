import { View, Text, ScrollView, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import NavBar from '../components/comman/NavBar';
import { colors } from '../utils/colors';
import FilterBadge from '../components/comman/FilterBadge';
import { Fonts } from '../assets/fonts';
import { notifacationsFilterList } from '../utils/array';
import AmountCard from '../components/notification/AmountCard';
import Icons from '../components/vectorIcons/Icons';
import HighLightCard from '../components/comman/HighLightCard';
import { HorizontalFilterList } from '../components/comman/HorizontalFilterList';
import { correctSize } from '../utils';
import { AnimatedWrapper } from '../components/Animation';

const Notifications = () => {
  const [selectedId, setSelectedId] = useState(notifacationsFilterList[0].id);

  return (
    <ScreenWrapper>
      <NavBar
        title="Notifications"
        hideLeftIcon={false}
        showRightIcon={true}
        rightIconName="ellipsis-vertical"
        rightIconFamily="FontAwesome6"
        rightIconColor={colors.black}
        rightButtonColor={''}
        border={false}
        onRightPress={() => {}}
      />

      <View style={styles.filterContainer}>
        <HorizontalFilterList
          items={notifacationsFilterList}
          selectedId={selectedId}
          onSelectItem={setSelectedId}
        />
      </View>
      <View>
        <ScrollView contentContainerStyle={styles.content}>
          <AnimatedWrapper>
            <Text style={styles.dateText}>Today</Text>

            <HighLightCard
              title={'New Matched Role'}
              description={`You've been matched to "Fashion Model for Luxury Brand Campaign" - 95% match`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'circle-question'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              borderColor={colors.lightBlue_3}
              status={true}
              statusColor={colors.gray_1}
              //   footer props
              footerLable={'2 minutes ago'}
              footerBtnColor={colors.primary}
              footerBtnText={'View Role'}
              footerBtnTextColor={colors.black}
            />
            <HighLightCard
              title={'Shortlisted'}
              description={`You've been shortlisted for "Commercial Actor - Tech Brand" by Dubai Media Productions`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'circle-check'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              borderColor={colors.lightBlue_3}
              status={true}
              statusColor={colors.darkGreen3}
              //   footer props
              footerLable={'1 hour ago'}
              footerBtnColor={''}
              footerBtnText={'View Details'}
              footerBtnTextColor={colors.darkgray}
            />
            <HighLightCard
              title={'Booking Confirmed'}
              description={`Your booking for "Event Host - Product Launch" is confirmed for Dec 15, 2024`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'calendar-check'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              outerChildren={false}
              borderColor={colors.lightBlue_3}
              status={true}
              statusColor={colors.blue_1}
              //   footer props
              footerLable={'1 hour ago'}
              footerBtnColor={''}
              footerBtnText={'View Details'}
              footerBtnTextColor={colors.darkgray}
            >
              <AmountCard
                bgColor={colors.lightBlue_7}
                borderColor={colors.lightBlue_8}
                contentColor={colors.blue_2}
                label1Size={12}
                label2Size={12}
                value1Size={12}
                value2Size={12}
                lable1FontFamily={Fonts.Inter_Medium}
                lable2FontFamily={Fonts.Inter_Medium}
                value1FontFamily={Fonts.Inter_SemiBold}
                value2FontFamily={Fonts.Inter_SemiBold}
                lable1={'Shoot Date'}
                value1={'Dec 15, 2024'}
                lable2={'Payment'}
                value2={'AED 3,500'}
              />
            </HighLightCard>
            <Text style={styles.dateText}>Yesterday</Text>
            <HighLightCard
              title={'Payment Released'}
              description={`AED 2,800 has been released to your account for "Fashion Show Model"`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'money-bill-wave'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              outerChildren={false}
              borderColor={colors.lightBlue_3}
              statusColor={colors.blue_1}
              //   footer props
              footerLable={'1 hour ago'}
              footerBtnColor={''}
              footerBtnText={'View Details'}
              footerBtnTextColor={colors.darkgray}
            >
              <AmountCard
                bgColor={colors.green_3}
                borderColor={colors.lightGreen_2}
                contentColor={colors.darkGreen}
                label1Size={12}
                label2Size={12}
                value1Size={14}
                value2Size={12}
                lable1FontFamily={Fonts.Inter_Medium}
                lable2FontFamily={Fonts.Inter_Medium}
                value1FontFamily={Fonts.Inter_Bold}
                value2FontFamily={Fonts.Inter_Bold}
                lable1={'Amount'}
                value1={'AED 2,800'}
                lable2={'Status'}
                value2={'Completed'}
                status={true}
                statusColor={colors.darkGreen_2}
              />
            </HighLightCard>
            <HighLightCard
              title={'New Review'}
              description={`Emirates Fashion Hub left you a 5- star review for your recent work`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'star'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              outerChildren={false}
              borderColor={colors.lightBlue_3}
              statusColor={colors.blue_1}
              //   footer props
              footerLable={'Yesterday, 10:15 AM'}
              footerBtnColor={''}
              footerBtnText={'View Review'}
              footerBtnTextColor={colors.darkgray}
            >
              <View style={styles.rating}>
                {[...Array(6)].map((_, index) => (
                  <Icons
                    key={index}
                    name="star"
                    size={20}
                    color={colors.orange}
                    family="FontAwesome6"
                  />
                ))}
              </View>
            </HighLightCard>

            <HighLightCard
              title={'Application Viewed'}
              description={`Luxury Brands UAE viewed your application for "Brand Ambassador"`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'briefcase'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              borderColor={colors.lightBlue_3}
              statusColor={colors.gray_1}
              //   footer props
              footerLable={'Yesterday, 9:20 AM'}
              footerBtnText={'View Job'}
              footerBtnTextColor={colors.darkgray}
            />
            <Text style={styles.dateText}>Earlier This Week</Text>
            <HighLightCard
              title={'Profile Boost Available'}
              description={`Boost your profile to appear in top search results for 7 days`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'bell'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              borderColor={colors.lightBlue_3}
              statusColor={colors.gray_1}
              //   footer props
              footerBtnColor={colors.primary}
              footerLable={'Dec 8, 2024'}
              footerBtnText={'Boost Now'}
              footerBtnTextColor={colors.black}
            />

            <HighLightCard
              title={'KYC Verification Approved'}
              description={`Your Emirates ID verification has been successfully approved`}
              titleSize={16}
              descriptionSize={14}
              footer={true}
              icon={'shield-halved'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.white}
              iconBg={colors.gray_1}
              bgColor={colors.white}
              borderColor={colors.lightBlue_3}
              statusColor={colors.gray_1}
              verified={true}
              footerBtn={false}
              //   footer props
              footerBtnColor={colors.primary}
              footerLable={'Dec 7, 2024'}
              footerBtnText={'Boost Now'}
              footerBtnTextColor={colors.black}
            /> 
          </AnimatedWrapper>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default Notifications;
const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.lightBlue_5,
    paddingHorizontal: correctSize(24),
    paddingTop: correctSize(16),
    paddingBottom: correctSize(150),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: correctSize(12),
  },
  filterContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
    paddingBottom: 21,
    paddingHorizontal: 24,
  },
  dateText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Bold,
    color: colors.gray_3,
    width: '100%',
    textAlign: 'center',
    marginBottom: correctSize(12),
  },
});
