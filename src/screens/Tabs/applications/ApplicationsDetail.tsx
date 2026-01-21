import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import React from 'react';
import NavBar from '../../../components/comman/NavBar';
import { colors } from '../../../utils/colors';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import InfoBanner from '../../../components/comman/InfoBanner';
import { Fonts } from '../../../assets/fonts';
import StarIcon from '../../../assets/svg/applications/StarIcon';
import BriefCaseIcon from '../../../components/vectorIcons/BriefCaseIcon';
import JobHeader from '../../../components/applications/JobHeader';
import JobInfoBadge from '../../../components/applications/JobInfoBadge';
import { jobInfoList } from '../../../utils/array';
import CheckCircleIcon from '../../../assets/svg/applications/CheckCircleIcon';
import { correctSize } from '../../../utils';

const ApplicationsDetail = () => {
  return (
    <ScreenWrapper>
      <NavBar
        title="Application Details"
        hideLeftIcon={false}
        showRightIcon={true}
        rightIconName="ellipsis-vertical"
        rightIconFamily="FontAwesome6"
        rightIconColor={colors.black}
        rightButtonColor={''}
        border={false}
        onRightPress={() => {}}
      />

      <View style={styles.wrapper}>
        <ScrollView>
          <View style={styles.container}>
            <InfoBanner
              containerborderColor={colors.lightBlue_3}
              gradient={true}
              gradientColor={[colors.lightBlue_2, colors.lightBlue_4]}
              containerMarginBottom={13}
              headingFamily={Fonts.InriaSerif_Bold}
              descriptionFamily={Fonts.Inter_Regular}
              showIcon
              svgIcon={<StarIcon />}
              iconBg={colors.gray_1}
              headingSize={14}
              heading={`Congratulations! You've been shortlisted`}
              headingColor={colors.darkgray_1}
              description={
                'The brand is interested in your profile. They may reach out soon to confirm booking.'
              }
              descriptionColor={colors.gray_1}
            />
          </View>

          <View style={styles.container}>
            <JobHeader
              title="Fashion Model for Summer Campaign"
              brand="Luxury Fashion Brand LLC"
              icon={<BriefCaseIcon fillColor={colors.white} />}
            >
              <View style={styles.row}>
                <View style={styles.rating}>
                  <StarIcon color={colors.orange} />
                  <Text style={styles.ratingText}>4.8</Text>
                </View>
                <View style={styles.dot} />
                <Text style={styles.locationText}>Dubai Marina</Text>
              </View>
            </JobHeader>

            <View style={styles.jobBadges}>
              {jobInfoList.map(item => (
                <JobInfoBadge
                  label={item.label}
                  value={item.value}
                  icon={item.icon}
                  key={item.id}
                />
              ))}
            </View>

            <Text style={styles.roleText}>Role Description</Text>

            <Text style={styles.roleDescription}>
              Looking for a confident female model aged 20- 28 for our summer
              fashion campaign. The shoot will feature beachwear and casual
              summer outfits.
            </Text>

            <View style={styles.requirements}>
              <CheckCircleIcon />
              <Text style={styles.requirementsText}>
                Professional modeling experience preferred
              </Text>
            </View>

            <View style={styles.requirements}>
              <CheckCircleIcon />
              <Text style={styles.requirementsText}>
                Height: 165cm - 180cm
              </Text>
            </View>

            <View style={styles.requirements}>
              <CheckCircleIcon />
              <Text style={styles.requirementsText}>
                Comfortable with outdoor shoots
              </Text>
            </View>

              <View style={styles.jobFooter}>
                <Text style={styles.smText}>Applied on</Text>
                <Text style={styles.dateTime}>March 15, 2024 at 2:30 PM</Text>
              </View>

          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default ApplicationsDetail;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.lightBlue_5,
  },
  container: {
    padding: correctSize(24),
    backgroundColor: colors.white,
    marginBottom: 8,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 50,
    backgroundColor: colors.gray_5,
    marginHorizontal: 8,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  locationText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
  },
  jobBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginVertical: 24,
  },
  roleText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: 12,
  },
  roleDescription: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    lineHeight: 23,
    color: colors.gray_1,
  },
  requirements: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  requirementsText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray,
  },
  jobFooter:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    borderTopWidth:1,
    borderTopColor:colors.white_1,
    paddingTop:correctSize(17),
    marginVertical:24,
  },
  smText:{
    fontSize:12,
    fontFamily:Fonts.Inter_Regular,
    color:colors.gray_4
  },
  dateTime:{
    fontSize:12,
    fontFamily:Fonts.Inter_Bold,
    color:colors.darkgray_1
  }
});
