import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import CustomText from '../text/CustomText';
import { styles } from './styles.js';
import { colors } from '../../utils/colors';
const FilterBadge = ({
  lable,
  onPress,
  bgColor,
  lableColor,
  lableSize,
  fontFamily,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.badge,
        { backgroundColor: bgColor || 'transparent', borderColor: bgColor || colors.gray },
      ]}
    >
      <CustomText
        label={lable}
        fontSize={lableSize}
        color={lableColor}
        fontFamily={fontFamily}
      />
    </TouchableOpacity>
  );
};

export default FilterBadge;
