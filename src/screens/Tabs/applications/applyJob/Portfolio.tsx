import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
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

const MAX_SELECTED = 4;

type GridImage = {
  id: string;
  uri: string;
  isLocal?: boolean;
};

const Portfolio = () => {
  const { profile } = useProfile();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [localImages, setLocalImages] = useState<GridImage[]>([]);

  const apiImages: GridImage[] = (profile?.portfolioImages ?? []).map(item => ({
    id: item.id,
    uri: `${ROUTES.MEDIA_URL}${item.url}`,
    isLocal: false,
  }));

  const allImages = [...apiImages, ...localImages];

  const toggleSelect = (id: string) => {
    const isSelected = selectedIds.includes(id);
    if (!isSelected && selectedIds.length >= MAX_SELECTED) return; // max reached
    setSelectedIds(prev =>
      isSelected ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleUpload = async () => {
    const granted = await requestPhotoLibraryPermission();
    if (!granted) return;

    const response = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
    if (response.didCancel || response.errorCode) return;

    const uri = response.assets?.[0]?.uri;
    if (!uri) return;

    const newImage: GridImage = { id: `local-${Date.now()}`, uri, isLocal: true };
    setLocalImages(prev => [...prev, newImage]);

    // auto-select only if under limit
    if (selectedIds.length < MAX_SELECTED) {
      setSelectedIds(prev => [...prev, newImage.id]);
    }
  };

  const isMaxReached = selectedIds.length >= MAX_SELECTED;

  return (
    <View>
      <Text style={styles.title}>Select Portfolio Samples</Text>
      <Text style={styles.subHeading}>Showcase your most relevant work.</Text>

      {/* Pass count to WorkSampleCard */}
      <WorkSampleCard count={selectedIds.length} />

      <View style={styles.grid}>
        {allImages.map(item => {
          const isSelected = selectedIds.includes(item.id);
          const isDisabled = isMaxReached && !isSelected; // not selected + max reached

          return (
            <TouchableOpacity
              activeOpacity={0.8}
              key={item.id}
              style={styles.imageContainer}
              onPress={() => toggleSelect(item.id)}
              disabled={isDisabled}
            >
              <FastImage
                source={{ uri: item.uri }}
                resizeMode={FastImage.resizeMode.cover}
                style={styles.image}
              />

              {/* Dim overlay for disabled unselected images */}
              {isDisabled && <View style={styles.disabledOverlay} />}

              {/* Selected overlay */}
              {isSelected && <View style={styles.overlay} />}

              {/* Check icon — top right, only when selected */}
              {isSelected && (
                <View style={styles.iconContainer}>
                  <CheckIcon color={colors.primary} />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <UploadMediaBtn onPress={handleUpload} />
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
    marginBottom:correctSize(14)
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
    backgroundColor: 'rgba(255,255,255,0.55)', // light blur effect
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