import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import React from 'react';
import UploadIcon from '../../../assets/svg/applications/UploadIcon';
import { colors } from '../../../utils/colors';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import AppText from '../../common/AppText';

interface UploadMediaBtnProps {
  onPress?: () => void;
  isLoading?:null | string
}
const UploadMediaBtn = ({ onPress,isLoading }: UploadMediaBtnProps) => {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={onPress}
      disabled={isLoading?true:false}
    >
      <View style={styles.iconContainer}>
        {isLoading?<ActivityIndicator color={colors.primary} size={"small"}/>:<UploadIcon />}
      </View>
      <AppText style={styles.title}>Upload New Work</AppText>
      <AppText style={styles.formate}>JPG, PNG or MP4 · Max 50MB</AppText>
    </TouchableOpacity>
  );
};

export default UploadMediaBtn;
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gray_5,
    padding: correctSize(16),
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
    backgroundColor: colors.white,
  },
  iconContainer: {
    width: correctSize(40),
    height: correctSize(40),
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white_1,
  },
  title: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray,
    marginVertical: correctSize(8),
  },
  formate: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Medium,
    color: colors.gray_3,
  },
});
