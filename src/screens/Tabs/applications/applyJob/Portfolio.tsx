import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Fonts } from '../../../../assets/fonts';
import { colors } from '../../../../utils/colors';
import { correctSize } from '../../../../utils';
import WorkSampleCard from '../../../../components/applications/applyJob/WorkSampleCard';
import { useProfile } from '../../../../hooks/useProfile';
import FastImage from 'react-native-fast-image';
import { ROUTES } from '../../../../services/routes';
import UploadMediaBtn from '../../../../components/applications/applyJob/UploadMediaBtn';
import CheckIcon from '../../../../assets/svg/applications/CheckIcon';
import { launchImageLibrary } from 'react-native-image-picker';
import { requestPhotoLibraryPermission } from '../../../../utils/permissions';
import { presignAndUpload } from '../../../../utils/uploadToS3';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/stores/store';
import {
  addSelection,
  removeSelection,
  resetPortfolio,
} from '../../../../redux/reducers/portfolioSlice';
import Toast from 'react-native-toast-message';
import { SlideLeftFade } from '../../../../components/Animation';

const MAX_SELECTED = 4;

type GridImage = {
  id: string;
  uri: string;
  isLocal?: boolean;
};

const Portfolio = () => {
  const dispatch = useDispatch();
  const { profile } = useProfile();
  const accessToken = useSelector((state: RootState) => state.user.accessToken);
  const selections = useSelector(
    (state: RootState) => state.portfolio.selections,
  );
  const { data } = useSelector((state: RootState) => state.applyJobProgress);

  const [localImages, setLocalImages] = useState<GridImage[]>([]);
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  useEffect(() => {
    if (!data?.portfolioSelections?.length) return;
    dispatch(resetPortfolio());
    data.portfolioSelections.forEach(s => {
      dispatch(
        addSelection({
          sourcePortfolioImageId: s.id,
          assetUrl: s.assetUrl,
          title: s.title ?? '',
          category: s.category ?? '',
          isUploaded: s.isUploaded,
        }),
      );
    });
  }, [data?.portfolioSelections]);

  const apiImages: GridImage[] = (profile?.portfolioImages ?? []).map(item => ({
    id: item.id,
    uri: `${ROUTES.MEDIA_URL}${item.url}`,
    isLocal: false,
  }));

  const progressImages: GridImage[] = (data?.portfolioSelections ?? [])
    .filter(s => !apiImages.find(a => a.id === s.id))
    .map(s => ({
      id: s.id,
      uri: `${ROUTES.MEDIA_URL}${s.assetUrl}`,
      isLocal: false,
    }));

  const allImages = [...apiImages, ...progressImages, ...localImages];

  const selectedIds = selections.map((s: any) => s.sourcePortfolioImageId);

  const toggleSelect = (image: GridImage) => {
    const isSelected = selectedIds.includes(image.id);

    if (!isSelected && selectedIds.length >= MAX_SELECTED) return;

    if (isSelected) {
      dispatch(removeSelection(image.id));
    } else {
      if (!image.isLocal) {
        const apiItem = profile?.portfolioImages?.find(p => p.id === image.id);
        dispatch(
          addSelection({
            sourcePortfolioImageId: image.id,
            assetUrl: apiItem?.url ?? '',
            isUploaded: false,
          }),
        );
      }
    }
  };

  const handleUpload = async () => {
    const granted = await requestPhotoLibraryPermission();
    if (!granted) return;

    const response = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });
    if (response.didCancel || response.errorCode) return;

    const asset = response.assets?.[0];
    if (!asset?.uri || !accessToken) return;

    const tempId = `local-${Date.now()}`;
    const newImage: GridImage = { id: tempId, uri: asset.uri, isLocal: true };

    setLocalImages(prev => [...prev, newImage]);
    setUploadingId(tempId);

    try {
      const { key } = await presignAndUpload(
        asset.uri,
        asset.fileName ?? `portfolio_${Date.now()}.jpg`,
        asset.type ?? 'image/jpeg',
        accessToken,
      );

      setLocalImages(prev =>
        prev.map(img => (img.id === tempId ? { ...img, id: key } : img)),
      );

      if (selectedIds.length < MAX_SELECTED) {
        dispatch(
          addSelection({
            sourcePortfolioImageId: key,
            assetUrl: key,
            title: '',
            category: '',
            isUploaded: true,
          }),
        );
      }
    } catch (err) {
      console.log('Portfolio upload error:', err);
      setLocalImages(prev => prev.filter(img => img.id !== tempId));
      Toast.show({
        type: 'error',
        text1: 'Upload failed',
        text2: 'Could not upload image. Please try again.',
      });
    } finally {
      setUploadingId(null);
    }
  };

  const isMaxReached = selectedIds.length >= MAX_SELECTED;

  const STAGGER = 150;
  return (
    <View>
      <SlideLeftFade delay={STAGGER * 1}>
        <Text style={styles.title}>Select Portfolio Samples</Text>
        <Text style={styles.subHeading}>Showcase your most relevant work.</Text>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <WorkSampleCard count={selectedIds.length} />
      </SlideLeftFade>
      <SlideLeftFade delay={STAGGER * 3}>
        <View style={styles.grid}>
          {allImages.map(item => {
            const isSelected = selectedIds.includes(item.id);
            const isUploading = uploadingId === item.id;
            const isDisabled = (isMaxReached && !isSelected) || isUploading;

            return (
              <TouchableOpacity
                activeOpacity={0.8}
                key={item.id}
                style={styles.imageContainer}
                onPress={() => toggleSelect(item)}
                disabled={isDisabled}
              >
                <FastImage
                  source={{ uri: item.uri }}
                  resizeMode={FastImage.resizeMode.cover}
                  style={styles.image}
                />

                {isUploading && <View style={styles.disabledOverlay} />}

                {isDisabled && !isUploading && (
                  <View style={styles.disabledOverlay} />
                )}

                {isSelected && <View style={styles.overlay} />}

                {isSelected && (
                  <View style={styles.iconContainer}>
                    <CheckIcon color={colors.primary} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 4}>
        <UploadMediaBtn onPress={handleUpload} />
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
  grid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    rowGap: correctSize(12),
    marginBottom: correctSize(14),
  },
  imageContainer: {
    height: correctSize(111),
    width: '49%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlay,
  },
  disabledOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  iconContainer: {
    position: 'absolute',
    top: correctSize(8),
    right: correctSize(8),
    width: correctSize(24),
    height: correctSize(24),
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.darkgray_1,
  },
});
