import { View, Text, StyleSheet, Pressable } from 'react-native';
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

const MAX_PHOTOS = 6;
const STAGGER = 150;
const PLACEHOLDER_URL = 'https://i.pinimg.com/736x/ac/4e/ba/ac4ebaf46561a0ea3617ed706b7ff37d.jpg';

const pickSingleImage = async (): Promise<string | null> => {
  const granted = await requestPhotoLibraryPermission();
  if (!granted) return null;
  const response = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
  if (response.didCancel || response.errorCode) return null;
  return response.assets?.[0]?.uri ?? null;
};

const pickMultipleImages = async (limit: number): Promise<string[]> => {
  const granted = await requestPhotoLibraryPermission();
  if (!granted) return [];
  const response = await launchImageLibrary({ mediaType: 'photo', selectionLimit: limit });
  if (response.didCancel || response.errorCode) return [];
  return (response.assets ?? []).map(a => a.uri).filter((uri): uri is string => !!uri);
};

const Portfolio = () => {
  const dispatch = useDispatch();
  const { imageUrl, portfolioImages } = useSelector(
    (state: RootState) => state.onboarding,
  );

  // Local state for UI display — shows real gallery photos
  const [profileUri, setProfileUri] = useState<string | null>(imageUrl);
  const [portfolioUris, setPortfolioUris] = useState<string[]>([]);

  const canAddMore = portfolioUris.length < MAX_PHOTOS;

  const handleProfilePress = async () => {
    const uri = await pickSingleImage();
    if (uri) {
      setProfileUri(uri); // ✅ show real photo in UI
      dispatch(setField({ imageUrl: PLACEHOLDER_URL })); // ✅ send placeholder to API
    }
  };

  const handleAddPhoto = async () => {
    const remaining = MAX_PHOTOS - portfolioUris.length;
    if (remaining <= 0) return;

    const uris = await pickMultipleImages(remaining);
    if (!uris.length) return;

    // Cap to remaining slots and merge with existing
    const capped = uris.slice(0, remaining);
    const newPortfolioUris = [...portfolioUris, ...capped];
    setPortfolioUris(newPortfolioUris); // ✅ update UI with real URIs

    // Build placeholder array matching exact count of selected photos
    const placeholders = newPortfolioUris.map(() => PLACEHOLDER_URL);
    dispatch(setField({ portfolioImages: placeholders })); // ✅ only valid URLs to API
  };

  const handleRemovePhoto = (index: number) => {
    const newPortfolioUris = portfolioUris.filter((_, i) => i !== index);
    setPortfolioUris(newPortfolioUris); // ✅ update UI

    // Rebuild placeholders to match remaining count
    const placeholders = newPortfolioUris.map(() => PLACEHOLDER_URL);
    dispatch(setField({ portfolioImages: placeholders })); // ✅ stays in sync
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
          <CameraButton uri={profileUri} onPress={handleProfilePress} />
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
            <Pressable style={styles.addBtn} onPress={handleAddPhoto}>
              <PlusIcon width={10} height={10} color={colors.blue_5} />
              <Text style={styles.addText}>Add Photos</Text>
            </Pressable>
          )}
        </View>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 4}>
        <View style={styles.grid}>
          {portfolioUris.map((uri, index) => (
            <AddButton
              key={index}
              uri={uri}
              onRemove={() => handleRemovePhoto(index)}
            />
          ))}
          {canAddMore && <AddButton onPress={handleAddPhoto} />}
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