import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import Icons from '../vectorIcons/Icons';

const CustomButton = ({
  onPress,
  title,
  backgroundColor,
  borderWidth,
  borderColor,
  width,
  height,
  alignSelf,
  borderRadius,
  marginTop,
  marginBottom,
  marginRight,
  marginLeft,
  fontSize,
  color,
  fontWeight,
  ShowIcon,
  fontFamily,
  loading,
  disabled,
  textTransform,
  leftIcon,
  iconColor,
  iconName,
  iconFamily,
  iconSize,
  addOpacity = false,
  paddingHorizontal,
  paddingVertical,
  addHeight = true,
  addWidth=true
}:any) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      disabled={disabled || !onPress}
      style={{
        paddingHorizontal:paddingHorizontal||0,
        paddingVertical:paddingVertical || 0,
        backgroundColor: (!addOpacity && disabled)
          ? colors?.gray
          : backgroundColor || colors.white,
        borderWidth: borderWidth || 0,
        borderColor: (!addOpacity && disabled) ? colors?.gray : borderColor || colors.black,
        width: addWidth&&(width || '100%'),
        height: addHeight&&(height || 55),
        alignSelf: alignSelf,
        marginRight: marginRight,
        marginTop: marginTop,
        marginLeft: marginLeft,
        marginBottom: marginBottom,
        borderRadius: borderRadius || 5,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: addOpacity && 0.3,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        {loading ? (
          <ActivityIndicator size={'small'} color={colors.black} />
        ) : (
            <>
            {leftIcon && (
          <Icons
            style={{ marginRight: 5 }}
            family={iconFamily}
            name={iconName}
            color={iconColor}
            size={iconSize}
          />
        )}
          <Text
            allowFontScaling={false}
            maxFontSizeMultiplier={1}
            style={{
              fontSize: fontSize || 17,
              color: disabled ? colors?.gray_2 : (color || colors.black),
              // fontWeight: fontWeight,
              fontFamily: fontFamily ? fontFamily : Fonts.Inter_Bold,
              textTransform: textTransform ? textTransform : 'uppercase',
              textAlign:'center'
            }}>
            {title}
          </Text>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton;

