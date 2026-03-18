import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import FastImage from 'react-native-fast-image';
import { images } from '../../../assets/images';
import { correctSize } from '../../../utils';
import CameraIcon from '../../../assets/svg/common/CameraIcon';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';

const EditBanner = () => {
  return (
    <View style={styles.banner}>
      <FastImage
        source={images.dummyBanner}
        style={styles.bannerImage}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.overlay} />
      <TouchableOpacity style={styles.cameraButton} activeOpacity={0.7}>
        <View style={styles.iconContainer}>
          <CameraIcon width={16} height={16} color={colors.white} />
        </View>
        <Text style={styles.editText}>Change Cover</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditBanner;
const styles = StyleSheet.create({
  banner: {
    height: correctSize(144),
    position: 'relative',
  },
  bannerImage: {
    height: '100%',
    width: '100%',
  },
  cameraButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: correctSize(-30) }, { translateY: correctSize(-30) }],
    gap: correctSize(4),
    alignItems: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 100,
    borderWidth: 0.7,
    borderColor: 'rgba(255, 255, 255, 0.40)',
    backgroundColor: 'rgba(255, 255, 255, 0.20)',
  },
  editText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.white,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
});
