import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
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
import { jobInfoList, timelineList } from '../../../utils/array';
import CheckCircleIcon from '../../../assets/svg/applications/CheckCircleIcon';
import ShieldIcon from '../../../assets/svg/applications/ShieldIcon';
import ArrowRight from '../../../assets/svg/applications/ArrowRight';
import AboutBrandCard from '../../../components/applications/AboutBrandCard';
import TimelineCard from '../../../components/applications/TimelineCard';
import TimelineRow from '../../../components/applications/TimelineRow';
import CustomButton from '../../../components/comman/CustomButton';
import ChatIcon from '../../../assets/svg/applications/ChatIcon';
import CrossIcon from '../../../components/vectorIcons/CrossIcon';
import { useNavigation } from '@react-navigation/native';
import { correctSize } from '../../../utils';
import screenIds from '../../../navigation/screenIds';

const ApplicationsDetail = () => {
  const navigation = useNavigation<any>();

  return (
    <ScreenWrapper>
      <NavBar
        title="Application Details"
        hideLeftIcon={false}
        showRightIcon={true}
        rightIconName="ellipsis-vertical"
        rightIconFamily="FontAwesome6"
        rightIconColor={colors.black}
        rightButtonColor={colors.white_1}
        border={true}
        onRightPress={() => {}}
      />

      <View style={styles.wrapper}>
        <ScrollView>
          <View style={styles.container}>
            <TimelineRow />

            <InfoBanner
              containerborderColor={colors.lightBlue_3}
              gradient={true}
              gradientColor={[colors.lightBlue_2, colors.lightBlue_4]}
              containerMarginBottom={correctSize(13)}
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
                  withGradient={item.withGradient}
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
              <Text style={styles.requirementsText}>Height: 165cm - 180cm</Text>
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

          <View style={styles.container}>
            <InfoBanner
              heading="Payment Protected"
              description="Funds secured in escrow"
              headingFamily={Fonts.Inter_SemiBold}
              descriptionFamily={Fonts.Inter_Regular}
              showIcon
              svgIcon={<ShieldIcon />}
              iconBg={colors.lightGreen_1}
              containerborderColor="transparent"
              containerPadding={0}
            />

            <InfoBanner
              description="AED 2,500 has been secured by the brand. Payment will be released to you within 24 hours after job completion confirmation."
              headingFamily={Fonts.Inter_SemiBold}
              descriptionFamily={Fonts.Inter_Regular}
              containerborderColor={colors.lightGreen_1}
              containerbgColor={colors.green_1}
              containerPadding={17}
              withIcon={false}
              containerMarginTop={correctSize(16)}
            />
          </View>

          <View style={styles.container}>
            <Text style={styles.mainHeading}>About the Brand</Text>

            <AboutBrandCard
              title="Luxury Fashion Brand LLC"
              rating={4.8}
              jobCount={89}
            />
          </View>

          <View style={styles.container}>
            <Text style={styles.mainHeading}>Application Timeline</Text>

            {timelineList.map(item => (
              <TimelineCard
                title={item.title}
                description={item.description}
                time={item.time}
                icon={item.icon}
                isShortlisted={item.isShortlisted}
                id={item.id}
                key={item.id}
              />
            ))}
          </View>
          <View style={[styles.container, styles.footer]}>
            <View style={styles.footerButton}>
              <CustomButton
                title="Message Brand"
                onPress={() => navigation.navigate(screenIds.stack.ChatScreen)}
                style={styles.button}
                textStyle={styles.buttonText}
                icon={<ChatIcon />}
              />
            </View>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => navigation.goBack()}
            >
              <CrossIcon
                width={12.51}
                height={12.51}
                fillColor={colors.red_3}
              />
            </TouchableOpacity>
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
    // paddingBottom: correctSize(50),
  },
  container: {
    padding: correctSize(24),
    backgroundColor: colors.white,
    marginBottom: correctSize(8),
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerButton: {
    flex: 1,
    marginRight: correctSize(12),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: correctSize(12),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(4),
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 50,
    backgroundColor: colors.gray_5,
    marginHorizontal: correctSize(8),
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
    gap: correctSize(16),
    marginVertical: correctSize(24),
  },
  roleText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: correctSize(12),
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
    gap: correctSize(8),
    marginTop: correctSize(8),
  },
  requirementsText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray,
  },
  jobFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.white_1,
    paddingTop: correctSize(17),
    marginVertical: correctSize(24),
  },
  smText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
  },
  dateTime: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  mainHeading: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
    marginBottom: correctSize(16),
  },
  closeBtn: {
    backgroundColor: colors.light_red,
    borderWidth: 1,
    borderColor: colors.pink_2,
    borderRadius: 12,
    width: correctSize(56),
    height: correctSize(56),
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    height: correctSize(56),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 0,
  },
  buttonText: {
    fontSize: 16,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.black,
    textTransform: 'capitalize',
    textAlign: 'center',
  },
});
