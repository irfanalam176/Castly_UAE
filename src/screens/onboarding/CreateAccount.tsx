import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Linking,
  // FlatList, // phone number temporarily disabled for App Store review
  // Modal, // phone number temporarily disabled for App Store review
} from 'react-native';
import React, { useState } from 'react';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import CustomInput from '../../components/common/CustomInput';
import { correctSize } from '../../utils';
import { SlideLeftFade } from '../../components/Animation';
import { useDispatch, useSelector } from 'react-redux';
import { setField } from '../../redux/reducers/onboardingSlice';
import { RootState } from '../../redux/stores/store';
import DatePicker from 'react-native-date-picker';
import AppText from '../../components/common/AppText';
import CheckIcon from '../../assets/svg/Home/CheckIcon';
import SimpleCheckIcon from '../../assets/svg/Home/SimpleCheckIcon';
// Phone number temporarily disabled for App Store review (Guideline 5.1.1(v))
/* const COUNTRY_CODES = [
  { code: '+971', flag: '🇦🇪', country: 'UAE' },
  { code: '+1', flag: '🇺🇸', country: 'US' },
  { code: '+44', flag: '🇬🇧', country: 'UK' },
  { code: '+966', flag: '🇸🇦', country: 'SA' },
  { code: '+91', flag: '🇮🇳', country: 'IN' },
  { code: '+92', flag: '🇵🇰', country: 'PK' },
  { code: '+20', flag: '🇪🇬', country: 'EG' },
  { code: '+33', flag: '🇫🇷', country: 'FR' },
  { code: '+49', flag: '🇩🇪', country: 'DE' },
  { code: '+81', flag: '🇯🇵', country: 'JP' },
]; */

const STAGGER = 150;
interface CreateAccountProps {
  termsAgreed?: boolean;
  setTermsAgreed: (value: boolean) => void;
}

const CreateAccount = ({ termsAgreed, setTermsAgreed }: CreateAccountProps) => {
  const dispatch = useDispatch();
  const { fullName, email, password, dob } = useSelector(
    (state: RootState) => state.onboarding,
  );

  // const [showCountryModal, setShowCountryModal] = useState(false); // phone number temporarily disabled for App Store review
  const [showPassword, setShowPassword] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // const selectedCountry =
  //   COUNTRY_CODES.find(c => c.code === phoneNumberPrefix) ?? COUNTRY_CODES[0]; // phone number temporarily disabled for App Store review

  const rules = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
  };

  const selectedDate = dob ? new Date(dob) : new Date();

  const formatDate = (iso: string) => {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <View>
      <SlideLeftFade delay={STAGGER * 1}>
        <AppText style={styles.title}>Let's start with you</AppText>
        <AppText style={styles.subHeading}>
          Create your Castly talent profile.
        </AppText>
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <CustomInput
          label="Full Name *"
          placeholder="Sarah Al-Mansouri"
          placeholderTextColor={colors.gray_3}
          inputContainerStyle={styles.inputContainer}
          inputStyle={styles.inputStyle}
          labelStyle={styles.inputLabel}
          value={fullName}
          onChangeText={v => dispatch(setField({ fullName: v }))}
        />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 3}>
        <CustomInput
          label="Email Address *"
          placeholder="sarah@example.com"
          placeholderTextColor={colors.gray_3}
          inputContainerStyle={styles.inputContainer}
          inputStyle={styles.inputStyle}
          labelStyle={styles.inputLabel}
          value={email}
          onChangeText={v => dispatch(setField({ email: v }))}
        />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 3}>
        <AppText style={[styles.inputLabel, { marginBottom: correctSize(5) }]}>
          Date of Birth (optional)
        </AppText>
        <TouchableOpacity
          style={[styles.inputContainer, styles.dobButton]}
          onPress={() => setShowDatePicker(true)}
          activeOpacity={0.7}
        >
          <AppText
            style={[
              styles.inputStyle,
              { color: dob ? colors.darkgray_1 : colors.gray_3 },
            ]}
          >
            {dob ? formatDate(dob) : 'DD MMM YYYY'}
          </AppText>
        </TouchableOpacity>

        <DatePicker
          modal
          open={showDatePicker}
          date={selectedDate}
          mode="date"
          maximumDate={
            new Date(new Date().setFullYear(new Date().getFullYear() - 16))
          } // 16+ only
          onConfirm={date => {
            setShowDatePicker(false);
            dispatch(setField({ dob: date.toISOString() }));
          }}
          onCancel={() => setShowDatePicker(false)}
        />
      </SlideLeftFade>

      {/* Phone number temporarily disabled for App Store review (Guideline 5.1.1(v))
      <SlideLeftFade delay={STAGGER * 4}>
        <AppText style={[styles.inputLabel, { marginBottom: correctSize(5) }]}>
          Phone Number *
        </AppText>
        <View style={styles.phoneWrapper}>
          <TouchableOpacity
            style={styles.countrySelector}
            onPress={() => setShowCountryModal(true)}
            activeOpacity={0.7}
          >
            <AppText style={styles.flagText}>{selectedCountry.flag}</AppText>
            <AppText style={styles.codeText}>{selectedCountry.code}</AppText>
            <AppText style={styles.chevron}>▾</AppText>
          </TouchableOpacity>

          <View style={styles.phoneInputWrapper}>
            <CustomInput
              placeholder="50 123 4567"
              placeholderTextColor={colors.gray_3}
              inputContainerStyle={styles.phoneInputContainer}
              inputStyle={styles.inputStyle}
              value={phoneNumber}
              onChangeText={v => dispatch(setField({ phoneNumber: v }))}
              keyboardType="phone-pad"
              maxLength={15}
            />
          </View>
        </View>
      </SlideLeftFade>
      */}

      <SlideLeftFade delay={STAGGER * 5}>
        <CustomInput
          label="Password *"
          placeholder="Enter password"
          placeholderTextColor={colors.gray_3}
          inputContainerStyle={styles.inputContainer}
          inputStyle={styles.inputStyle}
          labelStyle={styles.inputLabel}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={v => dispatch(setField({ password: v }))}
        />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 6}>
        <View style={styles.validationRow}>
          <View style={styles.indicator}>
            <View style={[styles.bar, rules.minLength && styles.barMet]} />
            <AppText
              style={[
                styles.validationText,
                rules.minLength && styles.validationTextMet,
              ]}
            >
              8+ chars
            </AppText>
          </View>
          <View style={styles.indicator}>
            <View style={[styles.bar, rules.hasUppercase && styles.barMet]} />
            <AppText
              style={[
                styles.validationText,
                rules.hasUppercase && styles.validationTextMet,
              ]}
            >
              Uppercase
            </AppText>
          </View>
          <View style={styles.indicator}>
            <View style={[styles.bar, rules.hasNumber && styles.barMet]} />
            <AppText
              style={[
                styles.validationText,
                rules.hasNumber && styles.validationTextMet,
              ]}
            >
              Number
            </AppText>
          </View>
        </View>
      </SlideLeftFade>

 <SlideLeftFade delay={STAGGER * 7}>
  <View style={styles.checkboxContainer}>
      <TouchableOpacity    
        onPress={() => setTermsAgreed(!termsAgreed)}
        activeOpacity={0.7}
        style={{alignSelf:'flex-start'}}
      >
        <View style={[
          styles.checkbox,
          termsAgreed && styles.checkboxChecked
        ]}>
          {termsAgreed && (
            <SimpleCheckIcon color={colors.primary} />
          )}
        </View>
        </TouchableOpacity>
      <AppText style={styles.privacyText}>
        By continuing, you agree to Castly's{' '} 
        <AppText style={styles.underLine} 
        onPress={() => Linking.openURL('https://castly.co/terms')}
        >
        Terms of Service</AppText > and{' '}
        <AppText
          style={styles.underLine}
          onPress={() => Linking.openURL('https://castly.co/privacy')}
        >
          Privacy Policy
        </AppText>
      </AppText>
      </View>
    </SlideLeftFade> 

      {/* Country code picker — temporarily disabled with phone number for App Store review
      <Modal visible={showCountryModal} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCountryModal(false)}
        >
          <View style={styles.modalSheet}>
            <AppText style={styles.modalTitle}>Select Country Code</AppText>
            <FlatList
              data={COUNTRY_CODES}
              keyExtractor={item => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.countryItem,
                    item.code === phoneNumberPrefix && styles.countryItemActive,
                  ]}
                  onPress={() => {
                    dispatch(setField({ phoneNumberPrefix: item.code }));
                    setShowCountryModal(false);
                  }}
                >
                  <AppText style={styles.flagText}>{item.flag}</AppText>
                  <AppText style={styles.countryName}>{item.country}</AppText>
                  <AppText style={styles.countryCode}>{item.code}</AppText>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
      */}
    </View>
  );
};

export default CreateAccount;

const styles = StyleSheet.create({
  title: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 20,
    color: colors.darkgray_1,
  },
  subHeading: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginBottom: correctSize(16),
  },
  inputStyle: { fontSize: 13, fontFamily: Fonts.Inter_Regular },
  inputContainer: {
    height: correctSize(45),
    backgroundColor: colors.lightBlue_5,
    marginBottom: correctSize(16),
  },
  inputLabel: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray,
  },
  phoneWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    marginBottom: correctSize(16),
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(4),
    paddingHorizontal: correctSize(10),
    height: correctSize(45),
    backgroundColor: colors.lightBlue_5,
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 14,
    width: correctSize(90),
  },
  phoneInputWrapper: { flex: 1, minWidth: 0 },
  phoneInputContainer: {
    height: correctSize(45),
    backgroundColor: colors.lightBlue_5,
    marginBottom: 0,
  },
  flagText: { fontSize: 16 },
  codeText: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
  },
  chevron: { fontSize: 10, color: colors.gray_3 },
  validationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: correctSize(8),
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(4),
  },
  bar: {
    height: correctSize(16),
    width: correctSize(4),
    backgroundColor: colors.gray,
    borderRadius: 20,
  },
  barMet: { backgroundColor: '#22C55E' },
  validationText: {
    fontSize: 9,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  validationTextMet: { color: '#22C55E' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: correctSize(20),
    borderTopRightRadius: correctSize(20),
    padding: correctSize(20),
    maxHeight: '60%',
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
    marginBottom: correctSize(12),
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: correctSize(10),
    paddingHorizontal: correctSize(8),
    borderRadius: correctSize(8),
    gap: correctSize(10),
  },
  countryItemActive: { backgroundColor: colors.lightBlue_5 },
  countryName: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
  },
  countryCode: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  dobButton: {
    justifyContent: 'center',
    paddingHorizontal: correctSize(12),
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.gray,
  },
  privacyText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    lineHeight: correctSize(20),
  },
  underLine: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: correctSize(10),
  },
  checkbox: {
    width: correctSize(20),
    height: correctSize(20),
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.gray_4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: correctSize(6),
  },
  checkboxChecked: {
    backgroundColor: colors.white,
    borderColor: colors.primary,
  },
});
