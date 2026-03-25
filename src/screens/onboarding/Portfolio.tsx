import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import CameraButton from '../../components/onboarding/CameraButton';
import AddButton from '../../components/onboarding/AddButton';
import PlusIcon from '../../assets/svg/common/PlusIcon';
import { launchImageLibrary } from 'react-native-image-picker';
import { requestPhotoLibraryPermission } from '../../utils/permissions';
import { SlideLeftFade } from '../../components/Animation';
import { useDispatch, useSelector } from 'react-redux';
import { setField } from '../../redux/reducers/onboardingSlice';
import { RootState } from '../../redux/stores/store';
import { presignAndUpload } from '../../utils/uploadToS3';

const MAX_PHOTOS = 6;
const STAGGER = 150;

const pickImage = async () => {
  const granted = await requestPhotoLibraryPermission();
  if (!granted) return null;
  const response = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: 1,
  });
  if (response.didCancel || response.errorCode) return null;
  const asset = response.assets?.[0];
  if (!asset?.uri) return null;
  return {
    uri: asset.uri,
    fileName: asset.fileName ?? `photo_${Date.now()}.jpg`,
    type: asset.type ?? 'image/jpeg',
  };
};

const uploadOrFallback = async (
  uri: string,
  fileName: string,
  type: string,
  accessToken: string | null,
): Promise<{ url: string; key: string | null }> => {
  if (!accessToken) return { url: uri, key: null };
  try {
    const { fileUrl, key } = await presignAndUpload(
      uri,
      fileName,
      type,
      accessToken,
    );
    return { url: fileUrl, key };
  } catch {
    return { url: uri, key: null }; // fallback to local uri
  }
};

const Portfolio = () => {
  const dispatch = useDispatch();
  const { imageUrl, portfolioImages } = useSelector(
    (state: RootState) => state.onboarding,
  );
  const accessToken = useSelector((state: RootState) => state.user.accessToken);

  const [profileUri, setProfileUri] = useState<string | null>(imageUrl);
  const [portfolioUris, setPortfolioUris] = useState<string[]>([]);
  const [uploadingProfile, setUploadingProfile] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);

  const canAddMore = portfolioUris.length < MAX_PHOTOS;

  const handleProfilePress = async () => {
    const file = await pickImage();
    if (!file) return;

    setProfileUri(file.uri);
    setUploadingProfile(true);

    try {
      const { url, key } = await uploadOrFallback(
        file.uri,
        file.fileName,
        file.type,
        accessToken,
      );
      dispatch(
        setField({
          imageUrl: key ?? url, // ✅ store key if available, else local uri
        }),
      );
    } finally {
      setUploadingProfile(false);
    }
  };

  const handleAddPhoto = async () => {
    if (portfolioUris.length >= MAX_PHOTOS) return;
    const file = await pickImage();
    if (!file) return;

    const newIndex = portfolioUris.length;
    setPortfolioUris(prev => [...prev, file.uri]);
    setUploadingIndex(newIndex);

    try {
      const { url, key } = await uploadOrFallback(
        file.uri,
        file.fileName,
        file.type,
        accessToken,
      );
      dispatch(
        setField({
          portfolioImages: [...portfolioImages, key ?? url], // ✅ store key if available
        }),
      );
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleRemovePhoto = (index: number) => {
    const newUris = portfolioUris.filter((_, i) => i !== index);
    setPortfolioUris(newUris);
    dispatch(
      setField({
        portfolioImages: portfolioImages.filter((_, i) => i !== index),
      }),
    );
  };

  return (
    <View>
      <SlideLeftFade delay={STAGGER * 1}>
        <Text style={styles.title}>Show your work</Text>
        <Text style={styles.subHeading}>
          Upload photos to attract more bookings.
        </Text>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <Text style={styles.inputLabel}>Profile Photo *</Text>
        <View style={styles.mainPhotoRow}>
          <View>
            <CameraButton uri={profileUri} onPress={handleProfilePress} />
            {uploadingProfile && (
              <ActivityIndicator
                style={styles.profileLoader}
                size="small"
                color={colors.darkgray_1}
              />
            )}
          </View>
          <View>
            <Text style={styles.photoText}>Your main photo</Text>
            <Text style={styles.photoTip}>
              Clear, well-lit face photo {'\n'}No sunglasses or filters
            </Text>
          </View>
        </View>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 3}>
        <View style={styles.row}>
          <Text style={styles.inputLabel}>
            Portfolio Photos ({portfolioUris.length}/{MAX_PHOTOS})
          </Text>
          {canAddMore && (
            <Pressable
              style={styles.addBtn}
              onPress={handleAddPhoto}
              disabled={uploadingIndex !== null}
            >
              <PlusIcon width={10} height={10} color={colors.blue_5} />
              <Text style={styles.addText}>Add Photos</Text>
            </Pressable>
          )}
        </View>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 4}>
        <View style={styles.grid}>
          {portfolioUris.map((uri, index) => (
            <View key={index}>
              <AddButton uri={uri} onRemove={() => handleRemovePhoto(index)} />
              {uploadingIndex === index && (
                <ActivityIndicator
                  style={styles.gridLoader}
                  size="small"
                  color={colors.darkgray_1}
                />
              )}
            </View>
          ))}
          {canAddMore && uploadingIndex === null && (
            <AddButton onPress={handleAddPhoto} />
          )}
        </View>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 5}>
        <Text style={styles.banner}>
          ⚡ Talent with 4+ portfolio photos get{' '}
          <Text style={styles.boldText}>3× more brand views</Text> in their
          first week.
        </Text>
      </SlideLeftFade>
    </View>
  );
};

export default Portfolio;

const styles = StyleSheet.create({
  title: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 20,
    color: colors.darkgray_1,
  },
  subHeading: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginBottom: correctSize(16),
  },
  inputLabel: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray,
    marginBottom: correctSize(6),
  },
  mainPhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(16),
    marginBottom: correctSize(8),
  },
  profileLoader: {
    position: 'absolute',
    bottom: 4,
    alignSelf: 'center',
  },
  gridLoader: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
  },
  photoText: {
    fontFamily: Fonts.Inter_Medium,
    fontSize: 13,
    color: colors.darkgray,
    lineHeight: correctSize(20),
  },
  photoTip: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    lineHeight: correctSize(16),
    color: colors.gray_3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: correctSize(16),
  },
  addText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Medium,
    color: colors.blue_5,
  },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: correctSize(5) },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: correctSize(10) },
  banner: {
    color: colors.darkBrown_2,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    lineHeight: correctSize(18),
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.yellow_4,
    padding: correctSize(12.7),
    marginTop: correctSize(16),
  },
  boldText: { fontFamily: Fonts.Inter_Bold },
});
