// ReportIssue.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Platform, KeyboardAvoidingView } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import FilterBadge from '../../../common/FilterBadge';
import CustomButton from '../../../common/CustomButton';
import InfoIcon from '../../../../assets/svg/common/InfoIcon';
import AppText from '../../../common/AppText';

const ISSUE_CATEGORIES = [
  'Payment Issue',
  'Escrow Problem',
  'App Bug',
  'Brand Misconduct',
  'Account Issue',
  'Other',
];

const MAX_LENGTH = 500;

const ReportIssue = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [description, setDescription] = useState('');

  const isValid = selectedCategory && description.trim().length > 0;

  return (
     <KeyboardAvoidingView
       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={80} 
  style={{ flex:1 }}
      >
    <View style={styles.wrapper}>
      {/* Issue Category */}
      <AppText style={styles.label}>Issue Category</AppText>
      <View style={styles.chipRow}>
        {ISSUE_CATEGORIES.map(cat => (
          <FilterBadge
            key={cat}
            item={{ label: cat }}
            onPress={() => setSelectedCategory(cat)}
            style={{
              borderColor:
                selectedCategory === cat ? colors.darkgray_1 : colors.gray,
              backgroundColor:
                selectedCategory === cat ? colors.darkgray_1 : colors.white,
            }}
            labelStyle={{
              fontSize: 13,
              fontFamily:
                selectedCategory === cat
                  ? Fonts.Inter_SemiBold
                  : Fonts.Inter_Regular,
              color:
                selectedCategory === cat ? colors.primary : colors.darkgray_1,
            }}
          />
        ))}
      </View>

      {/* Description */}
      <AppText style={styles.label}>Description</AppText>
     
        <TextInput
          style={styles.input}
          placeholder="Please describe the issue in detail..."
          placeholderTextColor={colors.gray_3}
          multiline
          scrollEnabled={false}
          value={description}
          onChangeText={text => {
            if (text.length <= MAX_LENGTH) setDescription(text);
          }}
          textAlignVertical="top"
          allowFontScaling={false}
  maxFontSizeMultiplier={1}
        />
    
      <AppText style={styles.charCount}>
        {description.length}/{MAX_LENGTH}
      </AppText>

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <InfoIcon color={colors.darkBrown} />
        <AppText style={styles.infoBannerText}>
          For urgent payment issues, please also contact us via WhatsApp for
          faster resolution.
        </AppText>
      </View>

      {/* Submit Button */}
      <CustomButton
        title="Submit Report"
        style={[styles.submitBtn, !isValid && styles.submitBtnDisabled]}
        textStyle={styles.submitBtnText}
        disabled={!isValid}
        onPress={() =>
          console.log('Submit report:', { selectedCategory, description })
        }
      />
    </View>
      </KeyboardAvoidingView>
  );
};

export default ReportIssue;

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(14),
  },
  label: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: correctSize(8),
  },
  input: {
    backgroundColor: colors.lightBlue_5,
    borderWidth: 1,
    borderColor: colors.gray,
    padding: correctSize(18),
    borderRadius: correctSize(12),
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
    height: correctSize(105),
    lineHeight: correctSize(20),
  },
  charCount: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    textAlign: 'right',
    marginTop: correctSize(8),
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    backgroundColor: colors.yellow_4,
    borderRadius: correctSize(12),
    borderWidth: 1,
    borderColor: colors.yellow_5,
    padding: correctSize(12),
  },
  infoBannerIcon: {
    fontSize: 14,
    color: colors.orange_4,
    marginTop: 1,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkBrown,
    lineHeight: correctSize(18),
  },
  submitBtn: {
    backgroundColor: colors.darkgray_1,
    borderRadius: correctSize(14),
  },
  submitBtnDisabled: {
    opacity: 0.4,
  },
  submitBtnText: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.primary,
  },
});
