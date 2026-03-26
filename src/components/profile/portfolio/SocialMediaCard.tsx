import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import EditIcon from '../../../assets/svg/common/EditIcon';
import { colors } from '../../../utils/colors';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import InstagramIcon from '../../../assets/svg/socialIcons/InstagramIcon';
import BlueTick from '../../../assets/svg/Profile/BlueTick';
import CustomButton from '../../common/CustomButton';
import PlusIcon from '../../../assets/svg/common/PlusIcon';

interface SocialMediaCardProps {
  onPress?: () => void;
  onAddAccount?: () => void;
}
const SocialMediaCard = ({ onPress, onAddAccount }: SocialMediaCardProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.cardHeader}>
        <Text style={styles.title}>Social Media</Text>
        <TouchableOpacity style={styles.editBtn} onPress={onPress}>
          <EditIcon color={colors.blue_5} />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.socialMedia}>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <InstagramIcon width={14} height={14} color={colors.white} />
          </View>
          <Text style={styles.plateformName}>followers · Instagram</Text>
        </View>

        <BlueTick />
      </View>

      <View style={styles.socialMedia}>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <InstagramIcon width={14} height={14} color={colors.white} />
          </View>
          <Text style={styles.plateformName}>followers · TikTok</Text>
        </View>

        <Text style={styles.connectBtn}>Connect</Text>
      </View>

      <CustomButton
        icon={<PlusIcon width={14} height={14} color={colors.darkgray} />}
        title=" Add Social Account"
        style={styles.button}
        textStyle={styles.buttonText}
        onPress={onAddAccount}
      />
    </View>
  );
};

export default SocialMediaCard;
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 0.7,
    borderColor: colors.white_1,
    backgroundColor: colors.white,
    padding: correctSize(16),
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
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
  },
  editText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Medium,
    color: colors.blue_5,
  },
  socialMedia: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    backgroundColor: colors.lightBlue_5,
    padding: correctSize(12),
    marginBottom: correctSize(12),
  },
  iconContainer: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.darkgray_1,
  },
  plateformName: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
  },
  connectBtn: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Medium,
    color: colors.blue_5,
  },
  button: {
    backgroundColor: colors.white_1,
    borderRadius: 14,
  },
  buttonText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray,
  },
});
