// ChatHeader.tsx
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import BackIcon from '../../assets/svg/Home/BackIcon';
import { useNavigation } from '@react-navigation/native';
import Badge from '../common/Badge';
import DotIcon from '../../assets/svg/common/DotIcon';
import FastImage from 'react-native-fast-image';
import { imageUrlFormate } from '../../utils/imageUrlFormate';

type Props = {
  name: string;
  subtitle?: string;
  status?: string;
  brandLogo?: string | null;
  onBack?: () => void;
  onMore?: () => void;
};

const ChatHeader = ({ name, subtitle, status, onBack, onMore, brandLogo }: Props) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={onBack ?? (() => navigation.goBack())}
      >
        <BackIcon />
      </TouchableOpacity>

      {brandLogo ? <View style={styles.avatar}>
        <FastImage
          source={{
            uri: imageUrlFormate(brandLogo),
          }}
          resizeMode={FastImage.resizeMode.cover}
          style={styles.brandLogo}
        />
      </View> :
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
        </View>}

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {status && (
        <Badge
          title={status}
          leftIcon={<DotIcon width={6} height={6} color={colors.green_5} />}
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
      )}
      {/* TODO: FUTURE IMPLEMENTATION */}
      {/* <TouchableOpacity style={styles.moreBtn} onPress={onMore}>
        <Text style={styles.moreDots}>⋮</Text>
      </TouchableOpacity> */}
    </View>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(12),
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
    gap: correctSize(10),
  },
  backBtn: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 99,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 99,
    backgroundColor: colors.darkgray_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLogo: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 99,
  },
  avatarText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.white,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(20),
  },
  subtitle: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  badge: {
    backgroundColor: colors.green_1,
    borderRadius: 20,
    paddingHorizontal: correctSize(10),
    paddingVertical: correctSize(4),
    borderWidth: 0.5,
    borderColor: colors.green_5,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.green_5,
  },
  moreBtn: {
    width: correctSize(32),
    height: correctSize(32),
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreDots: {
    fontSize: 20,
    color: colors.darkgray_1,
  },
});
