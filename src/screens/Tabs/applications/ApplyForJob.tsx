import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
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
import { Platform } from 'react-native';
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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import screenIds from '../../../navigation/screenIds';
import { formatDateRange } from '../../../utils/formatDateRange';
import Toast from 'react-native-toast-message';
import { getTotalBudgetPerMember } from '../../../utils/getTotalBudgetPerMember ';
import { pick } from '@react-native-documents/picker';
import { useFilesPresignMutation } from '../../../services/profileAPI';
import { uploadToS3 } from '../../../utils/uploadToS3';
import CrossIcon from '../../../components/vectorIcons/CrossIcon';
import { useGetSpecificJobsQuery } from '../../../services/applicationApi';
import ApplyForJobSkeleton from '../../../components/applyJob/ApplyForJobSkeleton';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
const ApplyForJob = () => {
  type uploadFileInfo = {
    fileName: string;
    fileSize?: number;
  };

  const navigation = useNavigation<any>();
  const [filesPresign] = useFilesPresignMutation();
  const route = useRoute<RouteProp<{ params: { id: string } }>>();

  const [errors, setErrors] = useState({
    coverLetter: '',
    availabilityStart: '',
    availabilityEnd: '',
    resumeUrl: '',
  });

  const params = {
    id: route.params?.id,
  };

  const { data, isLoading, isError } = useGetSpecificJobsQuery(params);
  const selectedJob = data?.data || {};
  console.log(selectedJob);

  const [xpLevel, setXpLevel] = useState(1);

  const [open, setOpen] = useState(false);
  const [datePickerMode, setDatePickerMode] = useState<'start' | 'end'>(
    'start',
  );

  const [availabilityStart, setAvailabilityStart] = useState<Date | null>(null);
  const [availabilityEnd, setAvailabilityEnd] = useState<Date | null>(null);

  const [coverLetter, setCoverLetter] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');

  const [expectedRate, setExpectedRate] = useState('');

  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<uploadFileInfo | null>();

  // Options state
  const [shareContactDetails, setShareContactDetails] = useState(true);
  const [availableForTravel, setAvailableForTravel] = useState(false);
  const [flexibleWithTiming, setFlexibleWithTiming] = useState(true);

  const JobStatusList = [{ id: 1, isVerified: true, isUrgent: false }];

  const formatSelectedDate = (date: Date | null) => {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const datePicker = () => (
    <DatePicker
      modal
      open={open}
      date={
        (datePickerMode === 'start' ? availabilityStart : availabilityEnd) ??
        new Date()
      }
      mode="date"
      minimumDate={
        datePickerMode === 'end' && availabilityStart
          ? availabilityStart
          : new Date()
      }
      onConfirm={date => {
        setOpen(false);
        if (datePickerMode === 'start') {
          setAvailabilityStart(date);
          // Reset end date if it's before the new start date
          if (availabilityEnd && date > availabilityEnd) {
            setAvailabilityEnd(null);
          }
        } else {
          setAvailabilityEnd(date);
        }
      }}
      onCancel={() => setOpen(false)}
    />
  );

  const handleSubmit = () => {
    let hasError = false;
    const newErrors = {
      coverLetter: '',
      availabilityStart: '',
      availabilityEnd: '',
      resumeUrl: '',
    };

    if (!coverLetter.trim()) {
      newErrors.coverLetter = 'Cover letter is required';
      hasError = true;
    }

    if (!availabilityStart) {
      newErrors.availabilityStart = 'Start date is required';
      hasError = true;
    }

    if (!availabilityEnd) {
      newErrors.availabilityEnd = 'End date is required';
      hasError = true;
    }
    if (!resumeUrl.trim()) {
      newErrors.resumeUrl = 'Resume File is required';
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) return; // stop submission if there are errors

    // Proceed with payload if all is valid
    const payload = {
      coverLetter,
      portfolioUrl,
      resumeUrl,
      uploadedFile,
      availabilityStart: availabilityStart?.toISOString(),
      availabilityEnd: availabilityEnd?.toISOString(),
      expectedRate: parseInt(expectedRate?.replace(/[^0-9]/g, '')) || 0,
      currency: selectedJob?.currency,
      experienceLevel:
        LevelsList.find(l => l.id === xpLevel)?.value || 'INTERMEDIATE',
      shareContactDetails,
      availableForTravel,
      flexibleWithTiming,
      matchScore: 98,
    };

    navigation.navigate(screenIds.stack.ReviewApplication, {
      applicationData: payload,
      id: selectedJob.id,
    });
  };

  const optionsValues = {
    '1': shareContactDetails,
    '2': availableForTravel,
    '3': flexibleWithTiming,
  };

  const handleOptionsChange = (id: string, value: boolean) => {
    if (id === '1') setShareContactDetails(value);
    if (id === '2') setAvailableForTravel(value);
    if (id === '3') setFlexibleWithTiming(value);
  };
  async function uploadResume() {
    type MediaType = {
      uri: string;
      fileName: string;
      type: string;
      fileSize?: number;
    };

    try {
      setUploading(true);
      const [resume] = await pick({
        type: [
          'application/pdf',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // DOCX
        ],
      });

      const MAX_SIZE = 10 * 1024 * 1024; // 10MB

      if (resume.size && resume.size > MAX_SIZE) {
        Toast.show({
          type: 'error',
          text1: 'File too large',
          text2: 'Max file size is 10MB',
        });
        return;
      }

      const media: MediaType = {
        uri: resume.uri,
        fileName: resume.name ?? 'resume',
        type: resume.type ?? 'application/octet-stream',
        fileSize: resume.size ?? undefined,
      };

      const payload = {
        fileName: media.fileName,
        contentType: media.type,
        size: media.fileSize,
        acl: 'public-read',
      };

      const presignRes = await filesPresign(payload).unwrap();
      const { uploadUrl, key } = presignRes.data;

      await uploadToS3(uploadUrl, media, percent => {});
      setResumeUrl(key);
      setUploadedFile({
        fileName: media.fileName,
        fileSize: media.fileSize,
      });
    } catch (err) {
      console.log('file picker error === ', err);
    } finally {
      setUploading(false);
    }
  }

  useEffect(() => {
    if (selectedJob?.subtotal) {
      setExpectedRate(`${selectedJob.subtotal}`);
    }
  }, [selectedJob?.subtotal]); 

  if (isLoading) {
    return (
      <ScreenWrapper>
        <NavBar
          title="Apply for Job"
          hideLeftIcon={false}
          showRightIcon={false}
          border={false}
        />
        <ApplyForJobSkeleton />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      {datePicker()}
    
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 40}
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
              <JobHeader
                title={selectedJob?.title}
                brand={selectedJob?.user?.companyName}
              >
                <View style={styles.row}>
                  <View style={styles.rating}>
                    <StarIcon color={colors.orange} />
                    <Text style={styles.ratingText}>
                      {selectedJob?.user?.rating || 0}
                    </Text>
                  </View>
                  <Text style={styles.locationText}>
                    {' '}
                    ({selectedJob?.user?.receivedRatings?.length || 0} reviews)
                  </Text>
                </View>
              </JobHeader>
              <View style={styles.badgeContainer}>
                <SquareBadge
                  title="100% Match"
                  bgColor={colors.lightBlue_2}
                  titleColor={colors.blue_5}
                  titleFamily={Fonts.Inter_SemiBold}
                />

                {JobStatusList.map(item => (
                  <SquareBadge
                    title={
                      item.isVerified
                        ? 'Verified'
                        : item.isUrgent
                        ? 'Urgent'
                        : ''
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
                  <Text style={styles.infoText}>
                    {selectedJob?.specifyLocation || 'N/A'}
                  </Text>
                </View>
                <View style={[styles.row, styles.jobInfoRow]}>
                  <CalendarIcon width={15.75} color={colors.darkgray} />

                  <Text style={styles.infoText}>
                    {formatDateRange(
                      selectedJob?.startDate,
                      selectedJob?.endDate,
                    )}
                  </Text>
                </View>
                <View style={[styles.row, styles.jobInfoRow]}>
                  <CashIcon width={15.75} color={colors.darkgray} />

                  <Text style={styles.priceText}>
                    {` ${selectedJob?.currency} ${selectedJob.subtotal}/day`}
                  </Text>
                </View>
              </View>
            </View>

            <View style={[styles.container, styles.header]}>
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
              <MatchScoreCard percentage={98} />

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
                listIcon={
                  <DotIcon width={8} height={8} color={colors.primary} />
                }
              />

              <Text style={styles.subHeading}>Cover Letter</Text>

              <TextInput
                multiline
                maxLength={500}
                numberOfLines={7}
                placeholder={`Tell us why you're perfect for this role...`}
                style={styles.textArea}
                placeholderTextColor={colors.gray_3}
                value={coverLetter}
                onChangeText={setCoverLetter}
              />
              <Text style={styles.countText}>
                {coverLetter?.length}/500 characters
              </Text>
              {errors.coverLetter ? (
                <Text style={styles.errorText}>{errors.coverLetter}</Text>
              ) : null}
              <Text style={styles.subHeading}>Portfolio Link (Optional)</Text>
              <CustomInput
                leftSvgIcon={<LinkIcon />}
                placeholder="https://yourportfolio.com"
                placeholderTextColor={colors.gray_3}
                value={portfolioUrl}
                onChangeText={setPortfolioUrl}
                inputContainerStyle={{
                  backgroundColor: colors.lightBlue_5,
                  borderColor: colors.gray,
                }}
              />

              <Text style={styles.subHeading}>Upload Resume</Text>

              <TouchableOpacity
                style={styles.uploadContainer}
                onPress={() => {
                  uploadResume();
                }}
                disabled={uploading}
              >
                {uploadedFile ? (
                  // ✅ Uploaded file view
                  <View style={styles.fileRow}>
                    <Text style={styles.fileName}>{uploadedFile.fileName}</Text>

                    <TouchableOpacity
                      onPress={() => {
                        setResumeUrl('');
                        setUploadedFile(null);
                      }}
                    >
                      <CrossIcon fillColor={colors.red} />
                    </TouchableOpacity>
                  </View>
                ) : (
                  // ✅ Upload button
                  <TouchableOpacity
                    style={[
                      { alignItems: 'center' },
                      uploading && { opacity: 0.6 },
                    ]}
                    onPress={uploadResume}
                    disabled={uploading}
                  >
                    {uploading ? (
                      <ActivityIndicator size="small" color={colors.orange_3} />
                    ) : (
                      <>
                        <UploadIcon />
                        <Text style={styles.uploadText}>Click to upload</Text>
                        <Text style={styles.formateText}>
                          PDF, DOC up to 10MB
                        </Text>
                      </>
                    )}
                  </TouchableOpacity>
                )}
              </TouchableOpacity>

              {errors.resumeUrl ? (
                <Text style={styles.errorText}>{errors.resumeUrl}</Text>
              ) : null}

              <View style={styles.titleHeader}>
                <Text style={styles.heading}>Availability</Text>
              </View>

              {/* Start Date */}
              <Text style={styles.dateLabel}>Start Date</Text>
              <View style={styles.datePickerRow}>
                <Text style={styles.dateText}>
                  {formatSelectedDate(availabilityStart)}
                </Text>

                <TouchableOpacity
                  style={styles.datePickerBtn}
                  onPress={() => {
                    setDatePickerMode('start');
                    setOpen(true);
                  }}
                >
                  <CalendarFillIcon
                    color={colors.black_1}
                    width={17}
                    height={18}
                  />
                </TouchableOpacity>
              </View>
              {errors.availabilityStart ? (
                <Text style={styles.errorText}>{errors.availabilityStart}</Text>
              ) : null}
              {/* End Date */}
              <Text style={styles.dateLabel}>End Date</Text>
              <View style={styles.datePickerRow}>
                <Text style={styles.dateText}>
                  {formatSelectedDate(availabilityEnd)}
                </Text>

                <TouchableOpacity
                  style={styles.datePickerBtn}
                  onPress={() => {
                    setDatePickerMode('end');
                    setOpen(true);
                  }}
                >
                  <CalendarFillIcon
                    color={colors.black_1}
                    width={17}
                    height={18}
                  />
                </TouchableOpacity>
              </View>
              {errors.availabilityEnd ? (
                <Text style={styles.errorText}>{errors.availabilityEnd}</Text>
              ) : null}
              <View style={styles.titleHeader}>
                <Text style={styles.heading}>Expected Rate</Text>
              </View>
              <CustomInput
                leftSvgIcon={<CoinsIcon color={colors.gray_3} />}
                placeholder={`AED 2,500`}
                value={expectedRate}
                onChangeText={setExpectedRate}
                keyboardType="numeric"
                leftText={selectedJob?.currency}
                leftIconContainerStyle={styles.expectedRate}
                inputStyle={styles.expectedRateInput}
                inputContainerStyle={{
                  backgroundColor: colors.lightBlue_5,
                  borderColor: colors.gray,
                }}
              />
              <Text style={styles.suggestText}>
                Suggested: {selectedJob?.currency} {expectedRate}/day
              </Text>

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

              <OptionsCard
                options={optionsList}
                title="Additional Information"
                values={optionsValues}
                onValueChange={handleOptionsChange}
              />

              <View>
                {/* Submit Application Button */}
                <CustomButton
                  title="Submit Application"
                  onPress={handleSubmit}
                  disabled={coverLetter.trim().length === 0}
                  style={styles.submitButton}
                  textStyle={styles.submitButtonText}
                />

                {/* Save as Draft Button */}
                <CustomButton
                  title="Save as Draft"
                  style={styles.draftButton}
                  textStyle={styles.draftButtonText}
                  onPress={() => console.log('Save as Draft')}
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
  screenHeight: { flexGrow: 1 },
  expectedRate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(16),
  },
  expectedRateInput: {
    fontSize: 18,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.gray,
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.white,
  },

  fileName: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Medium,
    color: colors.black,
    flex: 1,
  },

  errorText: {
    color: 'red',
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    marginTop: correctSize(4),
    marginBottom: correctSize(8),
  },
  priceText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  levelRow: {
    flexDirection: 'row',
    gap: correctSize(10),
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
    marginBottom: correctSize(16),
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
  dateLabel: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray_1,
    marginBottom: correctSize(8),
    marginTop: correctSize(12),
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
    gap: correctSize(4),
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
    gap: correctSize(8),
    marginVertical: correctSize(16),
  },
  jobInfoRow: {
    gap: correctSize(12),
  },
  infoText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.darkgray,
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
    gap: correctSize(5),
    marginTop: correctSize(28),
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
  submitButton: {
    backgroundColor: colors.primary, // will automatically turn gray if disabled
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 0,
    paddingHorizontal: 16,
    marginBottom: correctSize(12),
    height: correctSize(50),
    fontFamily: Fonts.Inter_Bold,
  },
  submitButtonText: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 18,
    color: colors.black, // will turn colors.gray_2 when disabled
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  draftButton: {
    paddingVertical: 0,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: correctSize(50),
  },
  draftButtonText: {
    fontFamily: Fonts.Inter_Medium,
    fontSize: 16,
    color: colors.black,
    textTransform: 'capitalize',
    textAlign: 'center',
  },
});
