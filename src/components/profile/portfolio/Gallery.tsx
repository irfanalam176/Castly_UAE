import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import PlusIcon from '../../../assets/svg/common/PlusIcon';
import FastImage from 'react-native-fast-image';
import { launchImageLibrary } from 'react-native-image-picker';
import { requestPhotoLibraryPermission } from '../../../utils/permissions';
import { ROUTES } from '../../../services/routes';

const MAX_PHOTOS = 6;

type GalleryImage = {
  id: string;
  uri: string;
  isLocal?: boolean;
};

const resolveUri = (url: string): string =>
  url.startsWith('uploads/') ? `${ROUTES.MEDIA_URL}${url}` : url;

const pickImage = async (): Promise<string | null> => {
  const granted = await requestPhotoLibraryPermission();
  if (!granted) return null;
  const response = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: 1,
  });
  if (response.didCancel || response.errorCode) return null;
  return response.assets?.[0]?.uri ?? null;
};

interface GalleryProps {
  portfolioImages: string[];
}

const Gallery = ({ portfolioImages }: GalleryProps) => {
  const [images, setImages] = useState<GalleryImage[]>(
    portfolioImages.map((url, index) => ({
      id: `api-${index}`,
      uri: resolveUri(url),
      isLocal: false,
    }))
  );

  useEffect(() => {
    setImages(prev => {
      const localImages = prev.filter(img => img.isLocal);
      const apiImages = portfolioImages.map((url, index) => ({
        id: `api-${index}`,
        uri: resolveUri(url),
        isLocal: false,
      }));
      return [...apiImages, ...localImages].slice(0, MAX_PHOTOS);
    });
  }, [portfolioImages]);

  const canAddMore = images.length < MAX_PHOTOS;

  const handleAdd = async () => {
    if (!canAddMore) return;
    const uri = await pickImage();
    if (!uri) return;
    setImages(prev => [
      ...prev,
      { id: `local-${Date.now()}`, uri, isLocal: true },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.cardHeader}>
        <Text style={styles.title}>
          Portfolio ({images.length}/{MAX_PHOTOS})
        </Text>
        {canAddMore && (
          <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
            <PlusIcon width={12} height={12} color={colors.blue_5} />
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.grid}>
        {images.map(img => (
          <View key={img.id} style={styles.imageWrapper}>
            <FastImage
              source={{ uri: img.uri }}
              style={styles.image}
              resizeMode={FastImage.resizeMode.cover}
            />
          </View>
        ))}

        {canAddMore && (
          <View style={styles.addSlotWrapper}>
            <TouchableOpacity style={styles.addSlot} onPress={handleAdd}>
              <PlusIcon width={20} height={20} color={colors.gray_3} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default Gallery;

const styles = StyleSheet.create({
  container: {
    marginBottom: correctSize(16),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: correctSize(10),
  },
  title: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
  },
  addText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Medium,
    color: colors.blue_5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: correctSize(6),
  },
  imageWrapper: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  addSlotWrapper: {
    width: '31%',
    aspectRatio: 1,
  },
  addSlot: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.gray_3,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white_1,
  },
});