// import {
//   ActivityIndicator,
//   Text,
//   TouchableOpacity,
//   View,
//   DimensionValue,
// } from 'react-native';
// import React from 'react';
// import { colors } from '../../utils/colors';
// import { Fonts } from '../../assets/fonts';
// import Icons from '../vectorIcons/Icons';
// import { TextStyle, ViewStyle } from 'react-native';
// import { correctSize } from '../../utils';

// export interface CustomButtonProps {
//   onPress?: () => void;
//   title?: string;

//   /* Layout & Style */
//   backgroundColor?: string;
//   borderWidth?: number;
//   borderColor?: string;
//   width?: DimensionValue;  // Changed to DimensionValue
//   height?: number;
//   alignSelf?: ViewStyle['alignSelf'];
//   borderRadius?: number;

//   marginTop?: number;
//   marginBottom?: number;
//   marginLeft?: number;
//   marginRight?: number;

//   paddingHorizontal?: number;
//   paddingVertical?: number;

//   addHeight?: boolean;
//   addWidth?: boolean;

//   /* Text */
//   fontSize?: number;
//   color?: string;
//   fontWeight?: TextStyle['fontWeight'];
//   fontFamily?: string;
//   textTransform?: TextStyle['textTransform'];

//   /* State */
//   loading?: boolean;
//   disabled?: boolean;
//   addOpacity?: boolean;

//   /* Icons */
//   ShowIcon?: boolean;
//   leftIcon?: boolean;
//   iconName?: string;
//   iconFamily?: string;
//   iconColor?: string;
//   svgIcon?:React.ReactNode;
//   iconSize?: number;
// }

// const CustomButton = ({
//   onPress,
//   title,
//   backgroundColor,
//   borderWidth,
//   borderColor,
//   width,
//   height,
//   alignSelf,
//   borderRadius,
//   marginTop,
//   marginBottom,
//   marginRight,
//   marginLeft,
//   fontSize,
//   color,
//   fontWeight,
//   ShowIcon,
//   fontFamily,
//   loading,
//   disabled,
//   textTransform,
//   leftIcon,
//   iconColor,
//   iconName,
//   iconFamily,
//   iconSize,
//   addOpacity = false,
//   paddingHorizontal,
//   paddingVertical,
//   addHeight = true,
//   addWidth = true,
//   svgIcon
// }: CustomButtonProps) => {

//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={onPress}
//       disabled={disabled || !onPress}
//       style={{
//         paddingHorizontal: paddingHorizontal ?? 0,
//         paddingVertical: paddingVertical ?? 0,
//         backgroundColor: (!addOpacity && disabled)
//           ? colors?.gray
//           : backgroundColor ?? colors.white,
//         borderWidth: borderWidth ?? 0,
//         borderColor: (!addOpacity && disabled) ? colors?.gray : borderColor ?? colors.black,
//         width: addWidth ? (width ?? '100%') : undefined,
//         height: addHeight ? (height ?? 55) : undefined,
//         alignSelf: alignSelf,
//         marginRight: marginRight,
//         marginTop: marginTop,
//         marginLeft: marginLeft,
//         marginBottom: marginBottom,
//         borderRadius: borderRadius ?? 5,
//         justifyContent: 'center',
//         alignItems: 'center',
//         opacity: (addOpacity && disabled) ? 0.3 : 1,
//       }}>
//       <View
//         style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//         }}>
//         {loading ? (
//           <ActivityIndicator size={'small'} color={colors.black} />
//         ) : (
//           <>
//             {leftIcon && iconName && (
//               <Icons
//                 style={{ marginRight: correctSize(5) }}
//                 family={iconFamily}
//                 name={iconName}
//                 color={iconColor}
//                 size={iconSize}
//               />
//             )}

//             {
//               leftIcon&&svgIcon&&(
//               <View style={{ marginRight: correctSize(10) }}>
//                 {svgIcon}
//               </View>
//               )
//             }
//             <Text
//               allowFontScaling={false}
//               maxFontSizeMultiplier={1}
//               style={{
//                 fontSize: fontSize || 17,
//                 color: disabled ? colors?.gray_2 : (color || colors.black),
//                 fontFamily: fontFamily ? fontFamily : Fonts.Inter_Bold,
//                 textTransform: textTransform ? textTransform : 'uppercase',
//                 textAlign: 'center'
//               }}>
//               {title}
//             </Text>
//           </>
//         )}
//       </View>
//     </TouchableOpacity>
//   );
// };

// export default CustomButton;
import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';
import Icons from '../vectorIcons/Icons';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { correctSize } from '../../utils';

interface CustomButtonProps {
  onPress?: () => void;
  title?: string;
  icon?: React.ReactNode | { name: string; family: string; color?: string; size?: number };
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  loading?: boolean;
  disabled?: boolean;
}

const CustomButton = ({ onPress, title, icon, style, textStyle, loading, disabled }: CustomButtonProps) => {

  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) return <View style={{ marginRight: 8 }}>{icon}</View>;
    const { name, family, color, size } = icon as { name: string; family: string; color?: string; size?: number };
    return <Icons name={name} family={family} color={color} size={size} style={{ marginRight: 8 }} />;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      disabled={disabled || !onPress}
      style={[
        styles.button,
        !style && styles.primaryButton, // default primary style if no style passed
        style,
        disabled && styles.disabledButton, // apply disabled style
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.black} />
      ) : (
        <>
          {renderIcon()}
          <Text
            allowFontScaling={false}
            maxFontSizeMultiplier={1}
            style={[
              styles.text,
              !textStyle && styles.primaryText, // default primary text if no textStyle
              textStyle,
              disabled && styles.disabledText, // apply disabled text style
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  disabledButton: {
    backgroundColor: colors.gray, // gray background when disabled
    borderColor: colors.gray,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
  },
  primaryText: {
    color: colors.black,
    fontFamily: Fonts.Inter_SemiBold,
  },
  disabledText: {
    color: colors.gray_2, // gray text when disabled
  },
});
