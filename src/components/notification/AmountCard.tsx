import { View, Text } from 'react-native';
import React from 'react';
import { styles } from './styles.js';
import CustomText from '../text/CustomText';
import Icons from '../vectorIcons/Icons';
const AmountCard = ({
  lable1,
  value1,
  lable2,
  value2,
  bgColor,
  borderColor,
  contentColor,
  label1Size,
  value1Size,
  label2Size,
  value2Size,
  status = false,
  statusColor,

  lable1FontFamily,
  lable2FontFamily,
  value1FontFamily,
  value2FontFamily,
}) => {
  return (
    <View
      style={[
        styles.amountCard,
        { backgroundColor: bgColor, borderColor: borderColor },
      ]}
    >
      <View style={[styles.row, { marginBottom: 8 }]}>
        <CustomText
          label={lable1}
          color={contentColor}
          fontSize={label1Size}
          fontFamily={lable1FontFamily}
        />
        <CustomText
          label={value1}
          color={contentColor}
          fontSize={value1Size}
          fontFamily={value2FontFamily}
        />
      </View>
      <View style={styles.row}>
        <CustomText
          label={lable2}
          color={contentColor}
          fontSize={label2Size}
          fontFamily={lable2FontFamily}
        />
        <View style={styles.row}>
          {status && (
            <Icons
              name={'circle'}
              color={statusColor}
              size={8}
              family={'FontAwesome6'}
              style={styles.status}
            />
          )}
          <CustomText
            label={value2}
            color={contentColor}
            fontSize={value2Size}
            fontFamily={value1FontFamily}
          />
        </View>
      </View>
    </View>
  );
};

export default AmountCard;
