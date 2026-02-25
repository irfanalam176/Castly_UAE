import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  Text,
  TextInput,
} from 'react-native';
import { colors } from '../../utils/colors';
import { useDispatch } from 'react-redux';
import { Fonts } from '../../assets/fonts';
import { logout } from '../../redux/reducers/userSlice';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import NavBar from '../../components/comman/NavBar';
import UserInfoCard from '../../components/profile/UserInfoCard';
import SkillsCard from '../../components/profile/SkillsCard';
import ProfileOption from '../../components/profile/ProfileOption';
import { ROUTES } from '../../services/routes';
import { correctSize } from '../../utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DetailCard from '../../components/profile/DetailsCard';
import Icons from '../../components/vectorIcons/Icons';
import InfoBanner from '../../components/comman/InfoBanner';
import { stackRoutes } from '../../navigation/screenIds';
import BankDetailsCard from '../../components/comman/BankDetailsCard';
import HighLightCard from '../../components/comman/HighLightCard';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  useCreateMediaMutation,
  useFilesPresignMutation,
  useGetProfileQuery,
  useUpdateDescriptionMutation,
} from '../../services/profileAPI';
import CustomButton from '../../components/comman/CustomButton';
import { launchImageLibrary } from 'react-native-image-picker';
import { uploadToS3 } from '../../utils/uploadToS3';
import Toast from 'react-native-toast-message';
import FastImage from 'react-native-fast-image';
import { resetUserProfileData } from '../../redux/reducers/userDataSlice';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { AppStackParamList, NavProp } from '../../navigation/navigationTypes';
import UserProfileSkeleton from '../../components/profile/UserProfileSkeleton';
import ShimmerBox from '../../components/profile/ShimmerBox';
const UserProfile = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useDispatch();
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState('');
  const [isUploadingProfileImage, setIsUploadingProfileImage] = useState(false);
  const { data, isSuccess, isError } = useGetProfileQuery();

  const [filesPresign] = useFilesPresignMutation();

  const [updateDescription, { isLoading }] = useUpdateDescriptionMutation();
  const [createMedia, { isLoading: isProfileLoading }] =
    useCreateMediaMutation();
  const { data: userData } = data ?? {};

  useEffect(() => {
    if (userData?.description) {
      setBioText(userData.description);
    }
  }, [userData]);

  useEffect(() => {
    if (isError) {
      Toast.show({
        type: 'error',
        text1: 'Failed to load profile',
      });
    }
  }, [isError]);


  const handleBioEdit = () => {
    setIsEditingBio(true);
  };

  const handleCancelBio = () => {
    setBioText(userData?.description || '');
    setIsEditingBio(false);
  };

  const handleSaveBio = async () => {
    const payload = {
      description: bioText,
    };

    await updateDescription(payload).unwrap();

    setIsEditingBio(false);
  };

  const measurementData = useMemo(() => {
    const m = userData?.measurements;
    if (!m) return [];

    return [
      {
        id: 'height',
        label: 'Height',
        value: `${m.height || '-'} ${m.heightUnit || ''}`,
      },
      {
        id: 'weight',
        label: 'Weight',
        value: `${m.weight || '-'} ${m.weightUnit || ''}`,
      },
      {
        id: 'dressSize',
        label: 'Dress Size',
        value: `${m.dressSize || '-'} ${m.dressSizeUnit || ''}`,
      },
      {
        id: 'shirtTopSize',
        label: 'Shirt/Top',
        value: `${m.shirtTopSize || '-'} ${m.shirtTopSizeUnit || ''}`,
      },
      {
        id: 'pantsSize',
        label: 'Pants Size',
        value: `${m.pantsSize || '-'} ${m.pantsSizeUnit || ''}`,
      },
      {
        id: 'shoeSize',
        label: 'Shoe Size',
        value: `${m.shoeSize || '-'} ${m.shoeSizeUnit || ''}`,
      },
    ];
  }, [userData]);

  const userImage = useMemo(() => {
    if (userData?.imageUrl) return userData.imageUrl;
    const profile = userData?.media?.find((m: any) => m.type === 'PROFILE');
    return profile ? `${ROUTES.MEDIA_URL}${profile.url}` : null;
  }, [userData]);

  const imageMedia = useMemo(() => {
    return userData?.media?.filter((m: any) => m.fileType === 'IMAGE') || [];
  }, [userData]);

  const handleLogin = async () => {
    dispatch(logout());
    dispatch(resetUserProfileData());
    await GoogleSignin.signOut();
    await AsyncStorage.setItem('isAuth', '');
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Auth' }],
      }),
    );
  };

  const navigateTo = (path: keyof AppStackParamList) => {
    navigation.navigate(path as any);
  };
  const editNavigateTo = (path: keyof AppStackParamList) => {
    navigation.navigate(path as any, { status: 'EDIT' });
  };

  async function uploadProfilePhoto() {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
      });

      if (result.didCancel) return;
      if (result.errorCode) {
        console.log(result.errorMessage);
        return;
      }

      const asset = result.assets?.[0];
      if (!asset?.uri) return;

      if (asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
        Toast.show({
          type: 'error',
          text1: 'File too large',
          text2: 'Please select an image under 10MB',
        });
        return;
      }
      setIsUploadingProfileImage(true);
      const presignPayload = {
        fileName: asset.fileName || 'profile.jpg',
        contentType: asset.type || 'image/jpeg',
        size: asset.fileSize,
        acl: 'public-read',
      };

      const presignRes: any = await filesPresign(presignPayload).unwrap();
      const { uploadUrl, key } = presignRes.data;

      await uploadToS3(uploadUrl, {
        uri: asset.uri,
        fileName: asset.fileName ?? '',
        type: asset.type ?? '',
        fileSize: asset.fileSize,
      });
      await createMedia({
        url: key,
        type: 'PROFILE',
        fileType: 'IMAGE',
        step: 2,
      }).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Profile photo updated',
      });
    } catch (error) {
      console.log('Upload error:', error);
      Toast.show({
        type: 'error',
        text1: 'Upload failed',
        text2: 'Please try again later',
      });
    } finally {
      setIsUploadingProfileImage(false);
    }
  }

  return (
    <ScreenWrapper>
      <NavBar
        title="Profile Settings"
        hideLeftIcon={true}
        showRightIcon={false}
        rightIconName="check"
        rightIconFamily="FontAwesome6"
        rightIconColor={colors.black}
        rightButtonColor={colors.primary}
        onRightPress={() => {}}
      />

      <View style={styles.body}>
        {isLoading ? (
          <UserProfileSkeleton />
        ) : (
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <UserInfoCard
              name={userData?.name || 'User Name'}
              role={userData?.role || 'Talent'}
              rating={userData?.rating ?? 0}
              reviews={userData?.reviewsCount ?? 0}
              image={userImage}
              isLoading={isUploadingProfileImage}
              onEditPress={() => {
                uploadProfilePhoto();
              }}
            />

            <View style={{ marginTop: correctSize(16) }} />

            <DetailCard
              title="Photos & Portfolio"
              description={`${imageMedia.length} photos uploaded`}
              icon={'images'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.darkgray_1}
              logoColor={colors.lightBlue_3}
              onEdit={() => editNavigateTo(stackRoutes.PortfolioScreen)}
            >
              <View style={styles.photosContainer}>
                {imageMedia.length === 0 ? (
                  // Show 3 skeleton placeholders when no images
                  <>
                    {[1, 2, 3].map(i => (
                      <View key={i} style={styles.photoItem}>
                        <ShimmerBox
                          width="100%"
                          height={70}
                          borderRadius={12}
                        />
                      </View>
                    ))}
                  </>
                ) : (
                  imageMedia.slice(0, 3).map((item: any) => (
                    <View style={styles.photoItem} key={item.id}>
                      <FastImage
                        source={{ uri: `${ROUTES.MEDIA_URL}${item.url}` }}
                        style={styles.photoImage}
                      />
                    </View>
                  ))
                )}

                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => editNavigateTo(stackRoutes.PortfolioScreen)}
                >
                  <Icons
                    name="plus"
                    size={24}
                    color={colors.darkgray}
                    family="FontAwesome6"
                  />
                </TouchableOpacity>
              </View>
            </DetailCard>

            <DetailCard
              title="Bio & Description"
              description={'Tell brands about yourself'}
              icon={'user'}
              iconFamily={'FontAwesome6'}
              iconColor={colors.purple}
              logoColor={colors.purple_2}
              onEdit={handleBioEdit}
            >
              <View style={styles.description}>
                {isEditingBio ? (
                  <>
                    <TextInput
                      value={bioText}
                      onChangeText={setBioText}
                      multiline
                      style={styles.bioText}
                    />

                    <View
                      style={{ flexDirection: 'row', marginTop: 10, gap: 10 }}
                    >
                      <View style={{ flex: 1 }}>
                        <CustomButton
                          title="Cancel"
                          style={[styles.outlineBtn]}
                          onPress={handleCancelBio}
                        />
                      </View>

                      <View style={{ flex: 1 }}>
                        <CustomButton
                          title="Edit"
                          onPress={handleSaveBio}
                          disabled={isLoading}
                          loading={isLoading}
                        />
                      </View>
                    </View>
                  </>
                ) : (
                  <Text style={styles.bioText}>
                    {bioText || 'No bio added'}
                  </Text>
                )}
              </View>
            </DetailCard>

            <View>
              <SkillsCard
                skills={userData?.skills || []}
                onEditPress={() => {
                  editNavigateTo(stackRoutes.SkillsScreen);
                }}
              />
            </View>

            <DetailCard
              title="Measurements"
              description={'Physical details'}
              icon={'ruler-vertical'}
              iconColor={colors.orange}
              logoColor={colors.yellow_2}
              onEdit={() => editNavigateTo(stackRoutes.PersonalInfoScreen)}
            >
              <FlatList
                numColumns={3}
                scrollEnabled={false}
                columnWrapperStyle={styles.measurementRow}
                data={measurementData}
                renderItem={({ item }) => (
                  <View style={styles.measurmentBadge}>
                    <Text style={styles.measurementLabel}>{item.label}</Text>
                    <Text style={styles.measurementValue}>{item.value}</Text>
                  </View>
                )}
                keyExtractor={item => item.id.toString()}
              />
            </DetailCard>

            <DetailCard
              title="Bank Details"
              description={'For secure payouts'}
              icon={'landmark'}
              iconColor={colors.darkGreen3}
              logoColor={colors.lightGreen_1}
              onEdit={() => editNavigateTo(stackRoutes.PaymentInfoScreen)}
            >
              <BankDetailsCard
                title={
                  userData?.userBankAccounts[
                    userData?.userBankAccounts?.length - 1
                  ]?.bankName
                }
                description={
                  userData?.userBankAccounts[
                    userData?.userBankAccounts?.length - 1
                  ]?.iban
                }
              />

              <InfoBanner
                gradient={false}
                containerbgColor={colors.lightBlue_2}
                containerborderColor={'transparent'}
                headingFamily={Fonts.Inter_Medium}
                descriptionFamily={Fonts.Inter_Regular}
                descriptionColor={colors.blue_3}
                iconColor={colors.blue_3}
                icon="shield-halved"
                showIcon={false}
                iconBg={'transparent'}
                iconHeight={20}
                iconWidth={20}
                description={'Your banking details are encrypted and secure.'}
                containerMarginBottom={correctSize(16)}
              />
            </DetailCard>

            <DetailCard
              title="KYC Verification"
              description={'Emirates ID verification'}
              icon={'id-card'}
              iconColor={colors.purple}
              logoColor={colors.purple_2}
              badgeText={'Verified'}
              badgeColor={colors.lightGreen_1}
              badgeTextColor={colors.darkGreen3}
            >
              <HighLightCard
                title={'Identity Verified'}
                description={'Your Emirates ID has been successfully verified'}
                subDescription={'Verified on: Dec 8, 2024'}
                icon={'circle-question'}
              >
                <View style={styles.divider} />
                <InfoBanner
                  gradient={false}
                  containerborderColor={'transparent'}
                  headingFamily={Fonts.Inter_Medium}
                  descriptionFamily={Fonts.Inter_Regular}
                  descriptionColor={colors.green_5}
                  iconColor={colors.green_5}
                  showIcon={false}
                  icon={'circle-info'}
                  iconBg={'transparent'}
                  iconHeight={20}
                  iconWidth={20}
                  containerPadding={1}
                  description={
                    'You can now receive direct payments from brands'
                  }
                />
              </HighLightCard>
            </DetailCard>

            <View style={styles.optionsContainer}>
              <ProfileOption
                index={1}
                title="Notifications"
                subtitle="Manage your alerts"
                iconName="notifications"
                iconFamily="Ionicons"
                onPress={() => navigateTo(stackRoutes.Notifications)}
              />
              <ProfileOption
                index={2}
                title="Privacy & Security"
                subtitle="Account protection"
                iconName="lock-closed"
                iconFamily="Ionicons"
                onPress={() => {}}
              />
              <ProfileOption
                index={3}
                title="Help & Support"
                subtitle="Get assistance"
                iconName="help-circle"
                iconFamily="Ionicons"
                onPress={() => {
                  navigateTo(stackRoutes.HelpCenter);
                }}
              />
            </View>

            <View style={styles.logoutContainer}>
              <ProfileOption
                index={4}
                title="Log Out"
                iconName="log-out-outline"
                iconFamily="Ionicons"
                backgroundColor={colors.light_red}
                danger={true}
                onPress={() => handleLogin()}
              />
            </View>
          </ScrollView>
        )}
      </View>
    </ScreenWrapper>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  outlineBtn: {
    backgroundColor: colors.white,
    borderColor: colors.gray,
    borderWidth: 1,
  },
  body: {
    backgroundColor: colors.lightBlue_5,
  },
  content: {
    marginTop: correctSize(12),
    paddingHorizontal: correctSize(24),
    paddingBottom: correctSize(50),
  },
  optionsContainer: {
    marginTop: correctSize(16),
    gap: correctSize(5),
  },
  logoutContainer: {
    marginTop: correctSize(20),
    marginBottom: correctSize(40),
  },
  description: {
    backgroundColor: colors.lightBlue_5,
    padding: correctSize(16),
    borderRadius: correctSize(12),
  },
  bioText: {
    fontSize: 14,
    color: colors.darkgray,
    fontWeight: '400',
  },
  bagesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  measurmentBadge: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 12,
    padding: correctSize(12),
    marginRight: correctSize(12),
    flex: 1,
  },
  measurementRow: {
    marginBottom: correctSize(12),
  },
  measurementLabel: {
    color: colors.gray_4,
    fontSize: 12,
  },
  measurementValue: {
    color: colors.darkgray_1,
    fontSize: 16,
    fontFamily: Fonts.Inter_Bold,
  },
  bankDetailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.lightBlue_5,
    padding: correctSize(16),
    borderRadius: correctSize(12),
    marginBottom: correctSize(12),
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    elevation: 2,
    marginRight: correctSize(12),
  },
  cardHeader: {
    flexDirection: 'row',
  },
  photosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  photoItem: {
    flex: 1,
    aspectRatio: 1,
    marginRight: correctSize(8),
    borderRadius: 12,
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  addBtn: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    backgroundColor: colors.green_4,
    height: 1,
    marginVertical: correctSize(12),
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
