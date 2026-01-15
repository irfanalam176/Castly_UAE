import {Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { colors } from '../../utils/colors';


type FilterBadgeProps={
  lable?:string,
  onPress?:()=>void,
  bgColor?:string,
  lableColor?:string,
  lableSize?:number,
  fontFamily?:string
}

const FilterBadge = ({
  lable,
  onPress,
  bgColor,
  lableColor,
  lableSize,
  fontFamily,
}:FilterBadgeProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.badge,
        { backgroundColor: bgColor || 'transparent', borderColor: bgColor || colors.gray },
      ]}
    >
      <Text
        style={{
          fontSize: lableSize,
          color: lableColor,
          fontFamily: fontFamily,
        }}
      >
        {lable}
      </Text>
    </TouchableOpacity>
  );
};

export default FilterBadge;

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginRight: 8,
  }
});