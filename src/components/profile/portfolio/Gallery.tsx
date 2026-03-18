import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import PlusIcon from '../../../assets/svg/common/PlusIcon';
import FastImage from 'react-native-fast-image';
import { launchImageLibrary } from 'react-native-image-picker';
import { requestPhotoLibraryPermission } from '../../../utils/permissions';

const MAX_PHOTOS = 6;

// Replace with your actual API images type
type GalleryImage = {
  id: string;
  uri: string;
  isLocal?: boolean; // true = just picked, false = from API
};

// Simulate API images — replace with real data/props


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

const Gallery = () => {

    const API_IMAGES: GalleryImage[] = [
  { id: 'api-1', uri: 'https://i.pinimg.com/control1/1200x/57/be/84/57be849433fc4628a2b82122fd2284d8.jpg' },
  { id: 'api-2', uri: 'https://i.pinimg.com/control1/1200x/57/be/84/57be849433fc4628a2b82122fd2284d8.jpg' },
];


  const [images, setImages] = useState<GalleryImage[]>(API_IMAGES);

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
      {/* Header */}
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

      {/* Grid */}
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

        {/* Empty add slot */}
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
  container:{
    marginBottom:correctSize(16)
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
