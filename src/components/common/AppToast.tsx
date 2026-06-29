import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ToastConfig } from 'react-native-toast-message';
import AppText from './AppText';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';

const ToastBase = ({
  text1,
  text2,
  borderColor,
}: {
  text1?: string;
  text2?: string;
  borderColor: string;
}) => (
  <View style={[styles.container, { borderLeftColor: borderColor }]}>
    {text1 && <AppText style={styles.text1}>{text1}</AppText>}
    {text2 && <AppText style={styles.text2}>{text2}</AppText>}
  </View>
);

export const toastConfig: ToastConfig = {
  success: ({ text1, text2 }) => (
    <ToastBase text1={text1} text2={text2} borderColor={colors.green} />
  ),
  error: ({ text1, text2 }) => (
    <ToastBase text1={text1} text2={text2} borderColor={colors.red} />
  ),
  info: ({ text1, text2 }) => (
    <ToastBase text1={text1} text2={text2} borderColor={colors.primary} />
  ),
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    backgroundColor: colors.white,
    borderLeftWidth: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  text1: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.black,
  },
  text2: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    marginTop: 2,
  },
});