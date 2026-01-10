import React from 'react';
import { Text } from 'react-native';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
const CustomText = ({
    textStyle,
    fontSize,
    marginTop,
    marginBottom,
    marginRight,
    marginLeft,
    alignSelf,
    fontFamily,
    fontStyle,
    textTransform,
    textAlign,
    label,
    color,
    fontWeight,
    bottom,
    width,
    borderColor,
    borderBottomWidth,
    marginVertical,
    paddingBottom,
    opacity,
    textDecorationLine,
    lineHeight,
}: any) => {
    return (
        <Text
            allowFontScaling={false}
            maxFontSizeMultiplier={1}
            style={[
                {
                    fontSize: fontSize || 12,
                    color: color || colors.black,
                    marginTop: marginTop || 0,
                    marginBottom: marginBottom || 0,
                    marginLeft: marginLeft || 0,
                    marginRight: marginRight || 0,
                    alignSelf: alignSelf || 'flex-start',
                    fontFamily: fontFamily || Fonts.Inter_Regular,
                    fontStyle: fontStyle,
                    // lineHeight: lineHeight ? lineHeight : 22,
                    textAlign: textAlign,
                    textTransform: textTransform,
                    bottom: bottom,
                    borderBottomWidth: borderBottomWidth,
                    borderColor: borderColor,
                    width: width,
                    marginVertical: marginVertical,
                    paddingBottom: paddingBottom,
                    opacity: opacity,
                    textDecorationLine: textDecorationLine,
                    includeFontPadding: false
                },
                textStyle,
            ]}>
            {label}
        </Text>
    );
};
export default CustomText;
