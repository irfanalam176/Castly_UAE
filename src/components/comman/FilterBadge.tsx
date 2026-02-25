import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { colors } from '../../utils/colors';
import Icons from '../vectorIcons/Icons';
import { View } from 'moti';
import { correctSize } from '../../utils';

type Items = {
  id?: number;
  label?: string;
  icon?: React.ReactNode;
};

type FilterBadgeProps = {
  item?: Items;
  onPress?: () => void;
  bgColor?: string;
  lableColor?: string;
  lableSize?: number;
  fontFamily?: string;
  icon?: React.ReactNode;
};

const FilterBadge = ({
  item,
  onPress,
  bgColor,
  lableColor,
  lableSize,
  fontFamily,
  icon
}: FilterBadgeProps) => {
  return (
    <TouchableOpacity
    activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.badge,
        {
          backgroundColor: bgColor || 'transparent',
          borderColor: bgColor || colors.gray,
        },
      ]}
    >
      <View style={styles.badgeContainer}>
        {item?.icon || icon}
        <Text
          style={{
            fontSize: lableSize,
            color: lableColor,
            fontFamily: fontFamily,
          }}
        >
          {item?.label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default FilterBadge;

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    paddingVertical: correctSize(10),
    paddingHorizontal: correctSize(20),
    borderRadius: 50,
    marginRight: correctSize(8),
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: correctSize(6),
  },
});
