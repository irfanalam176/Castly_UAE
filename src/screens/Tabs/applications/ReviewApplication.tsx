import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import NavBar from '../../../components/comman/NavBar';
import { colors } from '../../../utils/colors';
import JobHeader from '../../../components/applications/JobHeader';
import StarIcon from '../../../assets/svg/applications/StarIcon';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import CheckIcon from '../../../assets/svg/applications/CheckIcon';
import EditHeader from '../../../components/applications/EditHeader';
import CustomInput from '../../../components/comman/CustomInput';
import LinkIcon from '../../../assets/svg/applications/LinkIcon';
import FileCard from '../../../components/comman/FileCard';
import PdfIcon from '../../../assets/svg/applications/PdfIcon';
import CheckCircleIcon from '../../../assets/svg/applications/CheckCircleIcon';
import CoinsIcon from '../../../assets/svg/applications/CoinsIcon';
import { LevelsList, optionsList } from '../../../utils/array';
import LevelRadio from '../../../components/applications/LevelRadio';
import OptionsCard from '../../../components/applications/OptionsCard';
import MatchScoreCard from '../../../components/applications/MatchScoreCard';
import CustomButton from '../../../components/comman/CustomButton';
import CalendarFillIcon from '../../../assets/svg/Home/CalendarFillIcon';
import HorizontalDots from '../../../assets/svg/applications/HorizontalDots';
import { useRoute, useNavigation } from '@react-navigation/native';

const ReviewApplication = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { applicationData, selectedJob } = route.params;

  // Format date range for display
  const formatDateRange = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return 'No dates selected';

    const start = new Date(startDate);
    const end = new Date(endDate);

    const month = start.toLocaleString('en-US', { month: 'short' });
    const year = start.getFullYear();

    return `${month} ${start.getDate()}-${end.getDate()}, ${year}`;
  };

  // Get experience level ID from value
  const getExperienceLevelId = () => {
    const level = LevelsList.find(
      l => l.value === applicationData.experienceLevel,
    );
    return level ? level.id : 1;
  };

  // Options values from applicationData
  const optionsValues = {
    '1': applicationData.shareContactDetails,
    '2': applicationData.availableForTravel,
    '3': applicationData.flexibleWithTiming,
  };

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <NavBar
          title="Review Application"
          hideLeftIcon={false}
          showRightIcon={true}
          svgIcon={<HorizontalDots />}
          rightIconName="ellipsis-vertical"
          rightIconFamily="FontAwesome6"
          rightIconColor={colors.black}
          rightButtonColor={colors.white_1}
          border={true}
          onRightPress={() => {}}
        />

        <ScrollView contentContainerStyle={styles.body}>
          <View style={styles.container}>
            <JobHeader
              title={selectedJob.title}
              brand={selectedJob.user.companyName}
            >
              <View style={styles.row}>
                <View style={styles.rating}>
                  <StarIcon color={colors.orange} />
                  <Text style={styles.ratingText}>4.8</Text>
                </View>
                <Text style={styles.locationText}> (124 reviews)</Text>
              </View>
            </JobHeader>
          </View>

          <View style={[styles.container, { marginBottom: correctSize(12) }]}>
            <View style={styles.titleHeader}>
              <View style={styles.iconContainer}>
                <CheckIcon color={colors.darkgray_1} />
              </View>
              <Text style={styles.heading}>Review Your Application</Text>
            </View>
            <Text style={styles.mainText}>
              Please review all information before submitting. You can edit any
              section by tapping on it.
            </Text>
          </View>

          <View style={styles.container}>
            <EditHeader title="Cover Letter" />

            <View style={styles.textArea}>
              <TextInput
                multiline
                maxLength={500}
                numberOfLines={7}
                placeholder={`Tell us why you're perfect for this role...`}
                value={applicationData.coverLetter}
                placeholderTextColor={colors.darkgray}
                editable={false}
                style={styles.textInput}
              />
              <Text style={styles.countText}>
                {applicationData.coverLetter?.length || 0}/500 characters
              </Text>
            </View>
          </View>

          {applicationData.portfolioUrl && (
            <View style={styles.container}>
              <EditHeader title="Portfolio Link (Optional)" />
              <CustomInput
                editable={false}
                leftSvgIcon={<LinkIcon />}
                placeholder="https://yourportfolio.com"
                value={applicationData.portfolioUrl}
                inputContainerStyle={{
                  backgroundColor: colors.lightBlue_5,
                  borderColor: colors.gray,
                }}
              />
            </View>
          )}

          {applicationData.resumeUrl && (
            <View style={styles.container}>
              <EditHeader title="Resume" />
              <FileCard
                borderWidth={1}
                icon={<PdfIcon />}
                name="Resume_2024.pdf"
                size={2.4}
                rightIcon={
                  <CheckCircleIcon
                    width={24}
                    height={20}
                    color={colors.green}
                  />
                }
              />
            </View>
          )}

          <View style={styles.container}>
            <EditHeader title="Availability" />
            <View style={styles.datePickerRow}>
              <Text style={styles.dateText}>
                {formatDateRange(
                  applicationData.availabilityStart,
                  applicationData.availabilityEnd,
                )}
              </Text>

              <TouchableOpacity style={styles.datePickerBtn}>
                <CalendarFillIcon
                  color={colors.black_1}
                  width={17}
                  height={18}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.container}>
            <EditHeader title="Expected Rate" />
            <CustomInput
              editable={false}
              leftSvgIcon={<CoinsIcon color={colors.gray_3} />}
              placeholder="AED 2,500"
              value={`${applicationData.currency} ${applicationData.expectedRate}`}
              inputContainerStyle={{
                backgroundColor: colors.lightBlue_5,
                borderColor: colors.gray,
              }}
            />
            <Text style={styles.suggestText}>
              Suggested: {applicationData.currency}{' '}
              {applicationData.expectedRate}
              /day
            </Text>
          </View>

          <View style={styles.container}>
            <EditHeader title="Experience Level" />

            <View style={styles.levelRow}>
              {LevelsList.map(item => (
                <LevelRadio
                  label={item.label}
                  isActive={item.id === getExperienceLevelId()}
                  key={item.id}
                />
              ))}
            </View>
          </View>

          <View style={styles.grayContainer}>
            <OptionsCard
              options={optionsList}
              title="Additional Information"
              values={optionsValues}
            />

            <MatchScoreCard percentage={applicationData.matchScore} />

            <View>
              <CustomButton
                title="Submit Application"
                backgroundColor={colors.primary}
                fontSize={18}
                borderRadius={12}
                borderWidth={2}
                borderColor={colors.primary}
                textTransform="capitalize"
                marginTop={correctSize(24)}
                marginBottom={correctSize(12)}
                onPress={() => {
                  // Handle final submission
                  console.log('Final submission:', applicationData);
                  // Navigate to success screen or send to API
                }}
              />
              <CustomButton
                title="Go Back to Edit"
                fontSize={16}
                fontFamily={Fonts.Inter_Medium}
                borderRadius={12}
                borderWidth={2}
                borderColor={colors.gray}
                textTransform="capitalize"
                onPress={() => navigation.goBack()}
              />

              <Text style={styles.footerText}>
                By applying, you agree to our Terms & Conditions
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default ReviewApplication;

const styles = StyleSheet.create({
  levelRow: {
    flexDirection: 'row',
    gap: 10,
  },
  suggestText: {
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    fontSize: 14,
    marginTop: correctSize(5),
  },
  body: {
    backgroundColor: colors.lightBlue_5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: correctSize(12),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
  container: {
    padding: correctSize(24),
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },
  grayContainer: {
    padding: correctSize(24),
  },
  titleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: correctSize(30),
    marginBottom: correctSize(16),
  },
  iconContainer: {
    width: correctSize(24),
    height: correctSize(24),
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  heading: {
    fontSize: 18,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
  },
  mainText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
  },
  textArea: {
    height: correctSize(198),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray,
    padding: correctSize(8),
    backgroundColor: colors.lightBlue_5,
  },
  textInput: {
    color: colors.darkgray,
    verticalAlign: 'top',
    flex: 1,
  },
  countText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 12,
    color: colors.gray_3,
    marginVertical: correctSize(5),
  },
  footerText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    textAlign: 'center',
    marginTop: correctSize(12),
  },
  datePickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  datePickerBtn: {
    width: correctSize(58),
    height: correctSize(58),
    borderRadius: 14,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateText: {
    fontSize: 17,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.black,
    borderRadius: 14,
    height: correctSize(58),
    marginRight: correctSize(10),
    verticalAlign: 'middle',
    textAlign: 'center',
    flex: 1,
    backgroundColor: colors.primary,
  },
});
