import { View, Text, StyleSheet } from 'react-native';
import React, { Children } from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import Icons from '../vectorIcons/Icons';
import CustomText from '../text/CustomText';
import { Fonts } from '../../assets/fonts';
import CustomButton from '../button/CustomButton';

const HighLightCard = ({
  title,
  description,
  subDescription,
  footer = false,
  icon,
  iconSize,
  iconFamily,
  iconColor,
  iconBg,
  bgColor,
  border = false,
  borderColor,
  status,
  statusColor,

  footerBtn = true,
  verified = false,
  footerLable,
  footerBtnColor,
  footerBtnText,
  footerLableColor,
  footerBtnTextColor,
  footerBtnBorderColor,
  outerChildren = true,

  children,
}: any) => {
  return (
    <View
      style={[
        styles.highlightCard,
        {
          backgroundColor: bgColor || colors.green_3,
          borderColor: borderColor || colors.green_4,
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: iconBg || colors.darkGreen3, elevation: 0 },
          ]}
        >
          <Icons
            name={icon || 'help'}
            size={iconSize || 20}
            family={iconFamily || 'FontAwesome6'}
            color={iconColor || colors.white}
          />
        </View>
        <View>
          <CustomText
            label={title}
            fontSize={14}
            fontFamily={Fonts.InriaSerif_Bold}
            color={colors.darkgray_1}
          />
          <View style={{ width: '80%', marginTop: 4, marginBottom: 8 }}>
            <CustomText
              label={description}
              fontSize={12}
              color={colors.gray_1}
            />
          </View>

          <CustomText
            label={subDescription}
            fontSize={12}
            color={colors.gray_4}
          />

          {!outerChildren && children}

          {footer && (
            <View style={styles.footer}>
              <View style={{ flex: 1, alignItems: 'flex-start' }}>
                <CustomText
                  label={footerLable}
                  color={footerLableColor || colors.gray_3}
                  fontSize={12}
                  fontFamily={Fonts.Inter_Medium}
                />
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                {footerBtn && (
                  <CustomButton
                    title={footerBtnText}
                    textTransform={'capitalize'}
                    paddingVertical={10}
                    backgroundColor={footerBtnColor || ''}
                    borderRadius={8}
                    fontSize={12}
                    fontFamily={Fonts.Inter_SemiBold}
                    color={footerBtnTextColor || colors.black}
                    addHeight={false}
                    addWidth={false}
                    paddingHorizontal={10}
                    borderWidth={!footerBtnColor && 1}
                    borderColor={footerBtnBorderColor || colors.gray}
                    
                  />
                )}

                {
                    verified&&
                  <View style={styles.row}>
                   
                      <Icons
                        name={'circle'}
                        color={colors.darkGreen3}
                        size={8}
                        family={'FontAwesome6'}
                        style={styles.status}
                      />
                    
                    <CustomText
                      label={"Verified"}
                      color={colors.green}
                      fontFamily={Fonts.Inter_Medium}
                    />
                  </View>
                }
              </View>
            </View>
          )}
        </View>

        {status && (
          <Icons
            name={'circle'}
            family={'FontAwesome6'}
            size={8}
            color={statusColor}
          />
        )}
      </View>

      {outerChildren && children}
    </View>
  );
};

export default HighLightCard;

const styles = StyleSheet.create({
  cardHeader: {
    flexDirection: 'row',
  },
  highlightCard: {
    borderRadius: 12,
    padding: 17,
    borderWidth: 1,
    marginBottom:12
  },

  iconContainer: {
    width: correctSize(44), // Slightly smaller than nav button
    height: correctSize(44),
    borderRadius: 12, // Squircle
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    elevation: 2,
    marginRight: 12,
  },
  footer: {
    // flex:1,
    // alignSelf:"flex-start",
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems:"center"
  },
     row:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
    },
    status:{
        marginRight:5
    }
});
