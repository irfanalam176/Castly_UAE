import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import NavBar from '../../../components/comman/NavBar';
import { colors } from '../../../utils/colors';
import JobHeader from '../../../components/applications/JobHeader';
import StarIcon from '../../../assets/svg/applications/StarIcon';
import { Fonts } from '../../../assets/fonts';
import { correctSize } from '../../../utils';
import SquareBadge from '../../../components/applications/SquareBadge';
import CheckCircleIcon from '../../../assets/svg/applications/CheckCircleIcon';
import ClockFill from '../../../assets/svg/applications/ClockFill';
import PinIcon from '../../../assets/svg/applications/PinIcon';
import CalendarIcon from '../../../assets/svg/applications/CalendarIcon';
import CashIcon from '../../../assets/svg/applications/CashIcon';
import RequirementsCard from '../../../components/comman/RequirementsCard';
import {
  applicationTipsList,
  applyRequirementList,
  LevelsList,
  optionsList,
} from '../../../utils/array';
import MatchScoreCard from '../../../components/applications/MatchScoreCard';
import CheckIcon from '../../../assets/svg/applications/CheckIcon';
import DotIcon from '../../../assets/svg/applications/DotIcon';
import { KeyboardAvoidingView, Platform } from 'react-native';
import CustomInput from '../../../components/comman/CustomInput';
import LinkIcon from '../../../assets/svg/applications/LinkIcon';
import UploadIcon from '../../../assets/svg/applications/UploadIcon';
import CalendarFillIcon from '../../../assets/svg/Home/CalendarFillIcon';
import CoinsIcon from '../../../assets/svg/applications/CoinsIcon';
import LevelRadio from '../../../components/applications/LevelRadio';
import OptionsCard from '../../../components/applications/OptionsCard';
import CustomButton from '../../../components/comman/CustomButton';
import DatePicker from 'react-native-date-picker';
import ShareIcon from '../../../assets/svg/applications/ShareIcon';
import { useNavigation } from '@react-navigation/native';
import screenIds from '../../../navigation/screenIds';
const ApplyForJob = () => {
  const [xpLevel, setXpLevel] = useState(1);
  const navigation = useNavigation()


  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const[coverLetter,setCoverLetter]=useState("")
  const formatRangeDate = (from: Date, to: Date) => {
    const month = from.toLocaleString('en-US', { month: 'short' });
    const year = from.getFullYear();
    return `${month} ${from.getDate()}-${to.getDate()}, ${year}`;
  };

    const JobStatusList = [
    { id: 1, isVerified: true },
    { id: 2, isUrgent: true },
  ];

  const datePicker = () => (
    <DatePicker
      modal
      open={open}
      date={date}
      mode="date"
      onConfirm={selectedDate => {
        setOpen(false);
        setDate(selectedDate);

        if (!startDate) {
          setStartDate(selectedDate);
        } else {
          setEndDate(selectedDate);
        }
      }}
      onCancel={() => setOpen(false)}
    />
  );

  return (
    <ScreenWrapper>
      {datePicker()}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <NavBar
          title="Apply for Job"
          hideLeftIcon={false}
          showRightIcon={true}
          svgIcon={<ShareIcon />}
          rightIconName="ellipsis-vertical"
          rightIconFamily="FontAwesome6"
          rightIconColor={colors.black}
         rightButtonColor={colors.white_1}
          border={false}
          onRightPress={() => {}}
        />

        <ScrollView contentContainerStyle={styles.mainBody}>
          <View style={[styles.container, styles.header]}>
            <JobHeader title="Fashion Model" brand="Nike Middle East">
              <View style={styles.row}>
                <View style={styles.rating}>
                  <StarIcon color={colors.orange} />
                  <Text style={styles.ratingText}>4.8</Text>
                </View>
                <Text style={styles.locationText}> (124 reviews)</Text>
              </View>
            </JobHeader>
            <View style={styles.badgeContainer}>
              <SquareBadge
                title="98% Match"
                bgColor={colors.lightBlue_2}
                titleColor={colors.blue_5}
                titleFamily={Fonts.Inter_SemiBold}
              />

              {JobStatusList.map(item => (
                <SquareBadge
                  title={
                    item.isVerified ? 'Verified' : item.isUrgent ? 'Urgent' : ''
                  }
                  bgColor={
                    item.isVerified
                      ? colors.green_1
                      : item.isUrgent
                      ? colors.light_red2
                      : ''
                  }
                  titleColor={
                    item.isVerified
                      ? colors.green_5
                      : item.isUrgent
                      ? colors.red_2
                      : ''
                  }
                  titleFamily={Fonts.Inter_SemiBold}
                  icon={
                    item.isVerified ? (
                      <CheckCircleIcon
                        width={14}
                        height={12}
                        color={colors.green_5}
                      />
                    ) : item.isUrgent ? (
                      <ClockFill width={12} height={12} />
                    ) : (
                      ''
                    )
                  }
                  key={item.id}
                />
              ))}
            </View>

            <View>
              <View style={[styles.row, styles.jobInfoRow]}>
                <PinIcon width={15.75} color={colors.darkgray} />
                <Text>Dubai Mall, Dubai</Text>
              </View>
              <View style={[styles.row, styles.jobInfoRow]}>
                <CalendarIcon width={15.75} color={colors.darkgray} />
                <Text>Dec 18-20, 2024</Text>
              </View>
              <View style={[styles.row, styles.jobInfoRow]}>
                <CashIcon width={15.75} color={colors.darkgray} />
                <Text>AED 2,500/day</Text>
              </View>
            </View>
          </View>

          <View style={[styles.container,styles.header]}>
            <View style={styles.titleHeader}>
              <Text style={styles.heading}>Requirements</Text>
            </View>

            <RequirementsCard
              data={applyRequirementList}
              borderWidth={0}
              padding={0}
              iconColor={colors.green_5}
            />
          </View>

          <View style={styles.body}>
            <MatchScoreCard percentage={98}/>

            <View style={styles.titleHeader}>
              <View style={styles.iconContainer}>
                <CheckIcon color={colors.darkgray_1} />
              </View>
              <Text style={styles.heading}>Apply for Position</Text>
            </View>

            <RequirementsCard
              data={applicationTipsList}
              title="Application Tips"
              iconColor={colors.purple}
              borderWidth={1}
              listIcon={<DotIcon width={8} height={8} color={colors.primary} />}
            />

            <Text style={styles.subHeading}>Cover Letter</Text>

            <TextInput
              multiline
              maxLength={500}
              numberOfLines={7}
              placeholder={`Tell us why you're perfect for this role...`}
              style={styles.textArea}
              placeholderTextColor={colors.darkgray}
              onChangeText={(e)=>setCoverLetter(e)}
            />
            <Text style={styles.countText}>{coverLetter.length}/500 characters</Text>

            <Text style={styles.subHeading}>Portfolio Link (Optional)</Text>
            <CustomInput
              leftSvgIcon={<LinkIcon />}
              placeholder="https://yourportfolio.com"
              inputContainerStyle={{
                backgroundColor: colors.lightBlue_5,
                borderColor: colors.gray,
              }}
            />

            <Text style={styles.subHeading}>Upload Resume</Text>

            <TouchableOpacity style={styles.uploadContainer}>
              <UploadIcon />
              <Text style={styles.uploadText}>Click to upload</Text>
              <Text style={styles.formateText}>PDF, DOC up to 10MB</Text>
            </TouchableOpacity>

            <View style={styles.titleHeader}>
              <Text style={styles.heading}>Availability</Text>
            </View>

            <View style={styles.datePickerRow}>
              <Text style={styles.dateText}>
                {!startDate && 'From date'}

                {startDate && !endDate && 'To date'}

                {startDate && endDate && formatRangeDate(startDate, endDate)}
              </Text>

              <TouchableOpacity
                style={styles.datePickerBtn}
                onPress={() => setOpen(true)}
              >
                <CalendarFillIcon
                  color={colors.black_1}
                  width={17}
                  height={18}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.titleHeader}>
              <Text style={styles.heading}>Expected Rate</Text>
            </View>
            <CustomInput
              leftSvgIcon={<CoinsIcon color={colors.gray_3} />}
              placeholder="AED 2,500"
              inputContainerStyle={{
                backgroundColor: colors.lightBlue_5,
                borderColor: colors.gray,
              }}
            />
            <Text style={styles.suggestText}>Suggested: AED 2,500/day</Text>

            <View style={styles.titleHeader}>
              <Text style={styles.heading}>Experience Level</Text>
            </View>

            <View style={styles.levelRow}>
              {LevelsList.map(item => (
                <LevelRadio
                  label={item.label}
                  isActive={item.id === xpLevel}
                  key={item.id}
                  onPress={() => setXpLevel(item.id)}
                />
              ))}
            </View>

            <OptionsCard options={optionsList} title="Additional Information" />

            <View>
              <CustomButton
                title="Submit Application"
                backgroundColor={colors.primary}
                borderRadius={12}
                borderWidth={2}
                borderColor={colors.primary}
                textTransform="capitalize"
                marginBottom={correctSize(12)}
                onPress={()=>navigation.navigate(screenIds.stack.ReviewApplication)}
              />
              <CustomButton
              fontFamily={Fonts.Inter_Regular}
                title="Save as Draft"
                borderRadius={12}
                borderWidth={2}
                borderColor={colors.gray}
                textTransform="capitalize"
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

export default ApplyForJob;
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
  uploadText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    marginVertical: correctSize(12),
  },
  formateText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 12,
    color: colors.gray_3,
  },
  uploadContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: correctSize(10),
    borderWidth: 2,
    borderColor: colors.gray,
    borderRadius: 12,
    borderStyle: 'dotted',
  },
  mainBody: {
    paddingBottom: correctSize(50),
    backgroundColor: colors.lightBlue_5,
    // flex:1,
  },
  textArea: {
    height: correctSize(128),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray,
    padding: correctSize(8),
    color: colors.darkgray,
    verticalAlign: 'top',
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
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: correctSize(16),
  },
  jobInfoRow: {
    gap: 12,
  },
  body: {
    padding: correctSize(24),
  },
  container: {
    padding: correctSize(24),
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
    backgroundColor: colors.white,
  },
  titleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: correctSize(30),
    marginBottom: correctSize(12),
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
  subHeading: {
    fontSize: 14,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    marginVertical: correctSize(19),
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
});