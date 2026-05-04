import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
} from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { Dropdown } from 'react-native-element-dropdown';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import CustomButton from '../../common/CustomButton';
import BankIcon from '../../../assets/svg/common/BankIcon';
import CreditCardIcon from '../../../assets/svg/payments/CreditCardIcon';
import CustomInput from '../../common/CustomInput';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useAddBankMutation } from '../../../services/paymentApi';
import Toast from 'react-native-toast-message';

// FOR IRFAN- MAKE ONE SOURCE OF TRUTH FOR BANK NAMES AND CODES
const BANK_OPTIONS = [
  // Major National Banks
  { label: 'Emirates NBD', value: 'emirates_nbd' },
  { label: 'First Abu Dhabi Bank (FAB)', value: 'fab' },
  { label: 'Abu Dhabi Commercial Bank (ADCB)', value: 'adcb' },
  { label: 'Dubai Islamic Bank (DIB)', value: 'dib' },
  { label: 'Mashreq Bank', value: 'mashreq' },
  { label: 'Abu Dhabi Islamic Bank (ADIB)', value: 'adib' },
  { label: 'Emirates Islamic Bank', value: 'emirates_islamic' },
  { label: 'Commercial Bank of Dubai (CBD)', value: 'cbd' },
  { label: 'National Bank of Fujairah (NBF)', value: 'nbf' },
  { label: 'National Bank of Ras Al Khaimah (RAKBANK)', value: 'rakbank' },
  { label: 'Sharjah Islamic Bank (SIB)', value: 'sib' },
  { label: 'Bank of Sharjah', value: 'bank_of_sharjah' },
  { label: 'United Arab Bank (UAB)', value: 'uab' },
  { label: 'Ajman Bank', value: 'ajman_bank' },
  { label: 'Emirates Investment Bank', value: 'emirates_investment_bank' },
  { label: 'Invest Bank', value: 'invest_bank' },
  { label: 'National Bank of Umm Al Qaiwain (NBQ)', value: 'nbq' },
  { label: 'Bank of Baroda UAE', value: 'bank_of_baroda' },

  // International Banks Operating in UAE
  { label: 'HSBC UAE', value: 'hsbc' },
  { label: 'Citibank UAE', value: 'citibank' },
  { label: 'Standard Chartered UAE', value: 'standard_chartered' },
  { label: 'Barclays UAE', value: 'barclays' },
  { label: 'BNP Paribas UAE', value: 'bnp_paribas' },
  { label: 'Deutsche Bank UAE', value: 'deutsche_bank' },
  { label: 'Credit Agricole UAE', value: 'credit_agricole' },
  { label: 'Societe Generale UAE', value: 'societe_generale' },
  { label: 'Arab Bank UAE', value: 'arab_bank' },
  { label: 'Habib Bank AG Zurich UAE', value: 'habib_bank_ag' },
  { label: 'Habib Bank Limited UAE', value: 'habib_bank_limited' },
  { label: 'National Bank of Kuwait UAE', value: 'nbk_uae' },
  { label: 'Doha Bank UAE', value: 'doha_bank' },
  { label: 'Ahli Bank Qatar UAE', value: 'ahli_bank' },
  { label: 'Bank Muscat UAE', value: 'bank_muscat' },
  { label: 'Al Ahli Bank of Kuwait UAE', value: 'al_ahli_bank_kuwait' },
  { label: 'Janata Bank UAE', value: 'janata_bank' },
  { label: 'State Bank of India UAE', value: 'sbi_uae' },
  { label: 'Indian Bank UAE', value: 'indian_bank' },
  { label: 'Axis Bank UAE', value: 'axis_bank' },
  { label: 'ICICI Bank UAE', value: 'icici_bank' },
  { label: 'United Bank Limited UAE', value: 'ubl_uae' },
  { label: 'MCB Bank UAE', value: 'mcb_uae' },
  { label: 'Al Maryah Community Bank', value: 'al_maryah_bank' },
  { label: 'Wio Bank', value: 'wio_bank' },
  { label: 'Zand Bank', value: 'zand_bank' },
];

const ACCOUNT_TYPE_OPTIONS = [
  { label: 'Savings', value: 'savings' },
  { label: 'Current', value: 'current' },
];

type Props = {
  onSuccess?: () => void;
  addsheetRef: React.RefObject<ActionSheetRef | null>;
};

const AddAnotherAccountSheet = ({ addsheetRef, onSuccess }: Props) => {
  const insets = useSafeAreaInsets();
  const bottomInset =
    Platform.OS === 'android' ? correctSize(60) : insets.bottom;

  const [bankName, setBankName] = useState<string | null>(null);
  const [accountType, setAccountType] = useState<string | null>(null);
  const [holderName, setHolderName] = useState('');
  const [iban, setIban] = useState('');
  const [ibanError, setIbanError] = useState('');
  const [addBank, { isLoading }] = useAddBankMutation();
  const isValid =
    bankName && accountType && holderName.trim() && iban.trim().length >= 23;

  const validateIban = (text: string) => {
    setIban(text);
    const cleaned = text.replace(/\s/g, '');
    if (!cleaned) {
      setIbanError('');
    } else if (!cleaned.startsWith('AE')) {
      setIbanError('IBAN must start with AE');
    } else if (cleaned.length < 23) {
      setIbanError(`IBAN is too short (${cleaned.length}/23 characters)`);
    } else if (!/^AE\d{21}$/.test(cleaned)) {
      setIbanError('IBAN must contain only digits after AE');
    } else {
      setIbanError('');
    }
  };

  const resetForm = () => {
    setBankName(null);
    setAccountType(null);
    setHolderName('');
    setIban('');
    setIbanError('');
  };

  const handleSave = async () => {
    if (!isValid) return;
    const payload = {
      iban: iban,
      bankName: bankName,
      accountHolderName: holderName,
      accountType: accountType,
    };
    try {
      await addBank(payload).unwrap();
      Toast.show({
        type: 'success',
        text1: 'Bank Account Added Successfully',
      });
      resetForm();
      onSuccess?.();
    } catch (e: any) {
      Toast.show({
        type: 'error',
        text1: e?.data.message ?? 'Cannot add bank account',
      });
    }
    addsheetRef.current?.hide();
  };

  const renderDropdownItem = (item: { label: string; value: string }) => (
    <View style={styles.dropdownItem}>
      <Text style={styles.dropdownItemText}>{item.label}</Text>
    </View>
  );

  return (
    <ActionSheet
      ref={addsheetRef}
      gestureEnabled={false}
      keyboardHandlerEnabled={false}
      containerStyle={[
        styles.sheet,
        { height: correctSize(600) + bottomInset },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Add Bank Account</Text>
          <Text style={styles.subtitle}>UAE IBAN required for payouts</Text>
        </View>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => addsheetRef.current?.hide()}
        >
          <CrossIcon fillColor={colors.darkgray_1} width={12} height={12} />
        </TouchableOpacity>
      </View>

      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(bottomInset, correctSize(20)) },
        ]}
      >
        {/* Bank Name */}
        <Text style={styles.label}>Bank Name</Text>
        <Dropdown
          style={styles.dropdown}
          containerStyle={styles.dropdownContainer}
          selectedTextStyle={styles.dropdownSelectedText}
          placeholderStyle={styles.dropdownPlaceholder}
          itemTextStyle={styles.dropdownItemText}
          data={BANK_OPTIONS}
          labelField="label"
          valueField="value"
          placeholder="Select bank"
          value={bankName}
          onChange={item => setBankName(item.value)}
          renderLeftIcon={() => (
            <View style={styles.dropdownIcon}>
              <BankIcon width={16} height={16} color={colors.darkgray_1} />
            </View>
          )}
          renderItem={renderDropdownItem}
        />

        {/* Account Type */}
        <Text style={styles.label}>Account Type</Text>
        <Dropdown
          style={styles.dropdown}
          containerStyle={styles.dropdownContainer}
          selectedTextStyle={styles.dropdownSelectedText}
          placeholderStyle={styles.dropdownPlaceholder}
          itemTextStyle={styles.dropdownItemText}
          data={ACCOUNT_TYPE_OPTIONS}
          labelField="label"
          valueField="value"
          placeholder="Select account type"
          value={accountType}
          onChange={item => setAccountType(item.value)}
          renderItem={renderDropdownItem}
        />

        {/* Account Holder Name */}
        <Text style={styles.label}>Account Holder Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Sarah Al Mansoori"
          placeholderTextColor={colors.gray_3}
          value={holderName}
          onChangeText={setHolderName}
          autoCapitalize="words"
        />

        {/* IBAN */}
        <Text style={styles.label}>IBAN</Text>
        <CustomInput
          leftSvgIcon={
            <CreditCardIcon width={16} height={16} color={colors.darkgray_1} />
          }
          inputContainerStyle={[
            styles.input,
            ibanError ? { borderColor: colors.red } : {},
          ]}
          placeholder="AE  xx  xxxx  xxxx  xxxx  x821"
          placeholderTextColor={colors.gray_3}
          value={iban}
          onChangeText={validateIban}
          autoCapitalize="characters"
          maxLength={29}
        />
        {ibanError ? (
          <Text style={styles.ibanError}>{ibanError}</Text>
        ) : (
          <Text style={styles.ibanHint}>
            23-character UAE IBAN starting with AE
          </Text>
        )}

        {/* Security Note */}
        <View style={styles.securityNote}>
          <Text style={styles.securityIcon}>🔒</Text>
          <Text style={styles.securityText}>
            Your bank details are encrypted and only used for MamoPay payouts.
            Castly never stores your full IBAN in plaintext.
          </Text>
        </View>

        {/* Save Button */}
        <CustomButton
          title="Add Account"
          style={[styles.saveBtn, !isValid && styles.saveBtnDisabled]}
          textStyle={[
            styles.saveBtnText,
            !isValid && styles.saveBtnTextDisabled,
          ]}
          loading={isLoading}
          disabled={!isValid || isLoading}
          onPress={handleSave}
        />
      </KeyboardAwareScrollView>
    </ActionSheet>
  );
};

export default AddAnotherAccountSheet;

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: correctSize(24),
    borderTopRightRadius: correctSize(24),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(20),
    paddingVertical: correctSize(18),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(24),
  },
  subtitle: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(2),
  },
  closeBtn: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 99,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: correctSize(20),
    gap: correctSize(4),
  },

  // Label
  label: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
    marginBottom: correctSize(8),
    marginTop: correctSize(12),
  },

  // Dropdown
  dropdown: {
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: correctSize(12),
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(14),
    backgroundColor: colors.lightBlue_5,
  },
  dropdownContainer: {
    borderRadius: correctSize(12),
    borderWidth: 1,
    borderColor: colors.white_1,
    marginTop: -correctSize(20),
    overflow: 'hidden',
  },
  dropdownSelectedText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray_1,
  },
  dropdownPlaceholder: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  dropdownItem: {
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(14),
    borderBottomWidth: 0.5,
    borderBottomColor: colors.white_1,
  },
  dropdownItemText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
  },
  dropdownIcon: {
    marginRight: correctSize(10),
  },

  // Input

  inputIconLeft: {
    paddingLeft: correctSize(14),
  },
  input: {
    borderRadius: correctSize(14),
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(14),
    backgroundColor: colors.lightBlue_5,
    borderWidth: 1,
    borderColor: colors.gray,
  },
  inputWithIcon: {
    paddingLeft: correctSize(8),
  },
  ibanHint: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(6),
  },

  // Security note
  securityNote: {
    flexDirection: 'row',
    gap: correctSize(8),
    backgroundColor: colors.green_1,
    borderRadius: correctSize(12),
    padding: correctSize(12),
    marginTop: correctSize(16),
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: colors.green_4,
  },
  securityIcon: { fontSize: 14 },
  securityText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.green_5,
    lineHeight: correctSize(18),
  },

  // Button
  saveBtn: {
    backgroundColor: colors.darkgray_1,
    borderRadius: correctSize(14),
    marginTop: correctSize(20),
  },
  saveBtnDisabled: { opacity: 0.4 },
  saveBtnText: {
    color: colors.primary,
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
  },
  saveBtnTextDisabled: {
    color: colors.white,
  },
  ibanError: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.red,
    marginTop: correctSize(4),
  },
});
