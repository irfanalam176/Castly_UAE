import { View, TextInput, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import { colors } from '../../utils/colors';
import Icons from '../vectorIcons/Icons';
import CustomText from '../../components/text/CustomText'
import { Fonts } from '../../assets/fonts';

const CustomInput = ({
  placeholder,
  onChangeText,
  value,
  keyboardType,
  secureTextEntry,
  marginRight,
  marginLeft,
  withLabel,
  labelStyle,
  width,
  borderRadius,
  height,
  paddingHorizontal,
  searchIcon,
  borderColor,
  marginBottom,
  alignSelf,
  borderWidth,
  backgroundColor,
  errorMessage,
  isLeftIcon,
  leftIconSource,
  textAlignVertical,
  placeholderTextColor,
  fontSize,
  readOnly,
  headerAlignSelf,
  multiline,
  textAlign,
  labelFontFamily,
  leftIcon,
  iconName,
  iconColor,
  iconFamily,
  iconSize,
  labelMarginBottom,
  autoCapitalize,
  ...props
}: any) => {
  const [hidePass, setHidePass] = useState(secureTextEntry);

  return (
    <View
      style={{
        width: width || '100%',
        marginBottom: marginBottom || 0,
        alignSelf: alignSelf,
      }}>
      {withLabel && (
        <CustomText
          alignSelf={headerAlignSelf}
          textStyle={labelStyle}
          fontSize={fontSize || 13}
          fontFamily={labelFontFamily}
          color={colors.black}
          label={withLabel}
          marginBottom={labelMarginBottom}
        />
      )}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: borderWidth || 0.5,
          paddingVertical: 10,
          backgroundColor: backgroundColor || colors.white,
          borderRadius: borderRadius || 10,
          height: height || 60,
          paddingHorizontal,
          borderColor:
            //   errorMessage ? colors.red : 
            borderColor || colors.black,
        }}>
        {leftIcon && (
          <Icons
            style={{ marginRight: 5 }}
            family={iconFamily}
            name={iconName}
            color={iconColor}
            size={iconSize}
          />
        )}
        {/* {searchIcon && (
          <Icons
            style={{ marginRight: 5 }}
            family="Octicons"
            name="search"
            color={colors?.grey60}
            size={16}
          />
        )} */}

        <TextInput
          style={{
            width: searchIcon || isLeftIcon ? '92%' : '100%',
            height: '100%',
            color: colors.black,
            padding: 0,
            margin: 0,
            paddingHorizontal: 10,
            fontSize: 16,
          }}
          textAlignVertical={textAlignVertical}
          textAlign={textAlign}
          placeholder={placeholder}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          multiline={multiline}
          secureTextEntry={hidePass}
          //   marginRight={marginRight}
          //   marginLeft={marginLeft}
          placeholderTextColor={placeholderTextColor || colors.black}
          value={value}
          readOnly={readOnly}
          autoCapitalize={autoCapitalize}
        />

        {secureTextEntry && (
          <TouchableOpacity
            style={{ right: 30 }}
            onPress={() => setHidePass(!hidePass)}>
            <Icons
              family="Ionicons"
              name={hidePass ? 'eye-off' : 'eye'}
              color={iconColor}
              size={20}
            />
          </TouchableOpacity>
        )}
        {isLeftIcon && (
          <Image source={leftIconSource} style={{ height: 15, width: 15 }} />
        )}
      </View>
      {errorMessage && (
        <CustomText
          label={errorMessage}
          fontSize={10}
          fontFamily={Fonts.Inter_Bold}
          color={colors.red}
        />
      )}
    </View>
  );
};

export default CustomInput;
