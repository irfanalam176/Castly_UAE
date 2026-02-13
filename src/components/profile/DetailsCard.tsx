import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native';
import { MotiView } from 'moti';
import Icons from '../vectorIcons/Icons';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { AnimatedWrapper } from '../Animation';
import CustomButton from '../comman/CustomButton';
import { font } from '../../utils/font';
import { correctSize } from '../../utils';
import Badge from '../comman/Badge';

export interface DetailCardProps {
  title?: string;
  description?: string;

  onPress?: () => void;

  /* Icon */
  icon?: string;
  iconFamily?: string;
  iconColor?: string;
  logoColor?: string;

  /* Badge */
  badgeText?: string;
  badgeTextColor?: string;
  badgeColor?: string;

  /* Layout */
  bgColor?: string;

  /* Content */
  children?: React.ReactNode;
  onEdit?:()=>void;
}

const DetailCard = ({
  title,
  description,
  onPress,
  logoColor,
  icon,
  children,
  bgColor,
  iconColor,
  iconFamily,
  badgeText,
  badgeTextColor,
  badgeColor,
  onEdit
}: DetailCardProps) => {
  return (
    <AnimatedWrapper style={styles.container}>
      <View>
        {/* Header: Logo, Title, Bookmark */}
        <View style={styles.header}>
          <View
            style={[
              styles.logoContainer,
              { backgroundColor: logoColor || colors.darkgray_1 },
            ]}
          >
            <Icons
              name={icon || 'help'}
              family={iconFamily || 'FontAwesome6'}
              color={iconColor || colors.gray}
              size={24}
            />
          </View>

          <View style={styles.titleContainer}>
            <Text style={styles.titleText} numberOfLines={1}>
              {title}
            </Text>
            <Text style={styles.descriptionText}>{description}</Text>
          </View>

          {badgeText ? (
            <Badge
              bgColor={badgeColor}
              title={badgeText}
              titleColor={badgeTextColor}
            />
          ) : (
            <TouchableOpacity onPress={onEdit}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>

        {children}
      </View>
    </AnimatedWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: correctSize(16),
    marginBottom: correctSize(16),
    borderColor: colors.gray_2,
    shadowColor: colors.darkBrown,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    marginBottom: correctSize(16),
  },
  logoContainer: {
    width: correctSize(48),
    height: correctSize(48),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: correctSize(12),
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 18,
    color: colors.black,
  },
  descriptionText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_1,
  },
  editText: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts.Inter_Bold,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: correctSize(4),
  },
  bookmarkButton: {
    padding: correctSize(4),
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: correctSize(8),
    marginBottom: correctSize(16),
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(8),
    paddingVertical: correctSize(4),
    borderRadius: 8,
  },
  infoContainer: {
    gap: correctSize(12),
    marginBottom: correctSize(20),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
  },
  applyButton: {
    flex: 1,
    height: correctSize(44),
    backgroundColor: colors.yellow || '#FDE047', // Fallback yellow
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButton: {
    width: correctSize(44),
    height: correctSize(44),
    borderRadius: 12,
    backgroundColor: colors.gray_5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoInitial: {
    ...font(18, 700),
    color: colors.white,
    textAlign: 'center',
  },
});

export default DetailCard;
