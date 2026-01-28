import {
  Alert,
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { stackRoutes } from '../../navigation/screenIds';
import LogoHeader from '../../components/comman/LogoHeader';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import CustomInput from '../../components/comman/CustomInput';
import InfoBanner from '../../components/comman/InfoBanner';
import CustomButton from '../../components/comman/CustomButton';
import { btmContainer } from '../../utils/layout';
import { Dropdown } from 'react-native-element-dropdown';
import Icons from '../../components/vectorIcons/Icons';
import { BANK_LIST, SHIRT_SIZES } from '../../utils/array';
// import { logout, fetchUserProfile } from '../../redux/reducers/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { formatIban } from '../../utils/validateIBAN';
import { inputIcons } from '../../utils/iconConfig';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { useAddUserBankDetailsMutation, useGetProfileQuery } from '../../services/profileAPI';
import { correctSize } from '../../utils';

export default function PaymentInfoScreen({ navigation }: any) {
  const [accountHolderName, setAccountHolderName] = useState('');
  const [iban, setIban] = useState('');
  const [bankName, setBankName] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const dispatch = useDispatch();
  const { userData } = useSelector((state: any) => state.user);
  const [addUserBankDetails, { isLoading }] = useAddUserBankDetailsMutation()
  const { data:profileData, isError } = useGetProfileQuery();

  useEffect(()=>{
     if (profileData?.userBankAccounts[0]?.accountHolderName) {
      const data = profileData?.userBankAccounts[0];
      setAccountHolderName(data?.accountHolderName);
      setIban(data?.accountHolderName);
      setBankName(data?.bankName);
      setSwiftCode(data?.swiftCode);
    }
  },[profileData])

  // useEffect(() => {
  //   getUserData();
  // }, []);

  // const getUserData = async () => {
  //   if (userData?.userBankAccounts[0]?.accountHolderName) {
  //     const data = userData?.userBankAccounts[0];
  //     setAccountHolderName(data?.accountHolderName);
  //     setIban(data?.accountHolderName);
  //     setBankName(data?.bankName);
  //     setSwiftCode(data?.swiftCode);
  //   }
  // };

  const addUserPaymentDetails = async () => {
    const payload = {
      accountHolderName: accountHolderName,
      iban: iban,
      bankName: bankName,
      swiftCode: swiftCode,
      isPrimary: true,
    };
    try {
      const res: any = await addUserBankDetails(payload).unwrap()
      // await dispatch(fetchUserProfile() as any);
    } catch (err: any) {
      console.log('API Error:', err)
    }

  };

  const toggleConfirm = () => {
    setIsConfirmed(prev => !prev);
  };

  const handleNavigation = () => {
    // navigation.navigate(stackRoutes.PaymentInfoScreen)
  };
  return (
    <ScreenWrapper>
      <ScrollView
        style={styles.logoHeaderContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.body}>
          <LogoHeader />
          <Text style={styles.titleText}>Payment Details</Text>
          <Text style={styles.subtitleText}>
            Add your bank details to receive payments securely. Your information
            is encrypted and protected.
          </Text>
          <InfoBanner
            containerbgColor={colors.lightBlue_2}
            containerborderColor={colors.green_2}
            gradient={true}
            gradientColor={[colors.green_3, colors.green_1]}
            containerMarginBottom={correctSize(13)}
            headingFamily={Fonts.Inter_Bold}
            descriptionFamily={Fonts.Inter_Regular}
            iconPadding={10}
            icon={'lock'}
            iconBg={colors.darkGreen_2}
            heading={'Bank-Level Security'}
            headingColor={colors.darkGreen}
            description={
              'Your banking information is encrypted with 256-bit SSL and never shared with brands. Payments are processed through secure escrow.'
            }
            descriptionColor={colors.darkGreen_1}
          />
          <CustomInput
            label="Account Holder Name"
            leftIcon={inputIcons.userProfile}
            containerStyle={styles.inputContainer}
            labelStyle={styles.inputLabel}
            inputContainerStyle={styles.inputFieldContainer}
            inputStyle={styles.inputField}
            value={accountHolderName}
            onChangeText={setAccountHolderName}
            placeholder="Enter full name as per Emirates ID"
            placeholderTextColor={colors.gray_2}
          />

          <Text style={styles.hintText}>
            Must match the name on your bank account
          </Text>

          {/* IBAN Number Input */}
          <CustomInput
            label="IBAN Number"
            leftIcon={inputIcons.bank}
            containerStyle={styles.inputContainer}
            labelStyle={styles.inputLabel}
            inputContainerStyle={styles.inputFieldContainer}
            inputStyle={styles.inputField}
            value={iban}
            onChangeText={(value: string) => setIban(formatIban(value))}
            placeholder="AE07 0331 2345 6789 0123 456"
            placeholderTextColor={colors.gray_2}
          />

          <Text style={styles.hintText}>
            UAE IBAN starts with AE followed by 21 digits
          </Text>

          <Text style={styles.labelText}>Bank Name</Text>
          <Dropdown
            containerStyle={{
              backgroundColor: colors.white,
              borderColor: colors.gray,
              borderWidth: 1,
              borderRadius: 12,
            }}
            itemTextStyle={{
              color: colors.darkgray_1,
              textTransform: 'capitalize',
            }}
            selectedTextStyle={{ color: colors.darkgray_1 }}
            style={styles.dropdown}
            data={BANK_LIST}
            labelField="label"
            valueField="value"
            placeholder="Select your bank"
            placeholderStyle={{ color: colors.darkgray_1 }}
            value={bankName}
            onChange={i => setBankName(i?.value)}
            iconColor={colors.black}
            activeColor={colors.gray}
          />

          {/* SWIFT/BIC Code Input */}
          <CustomInput
            label="SWIFT/BIC Code"
            leftIcon={inputIcons.globe}
            containerStyle={styles.inputContainer}
            labelStyle={styles.inputLabel}
            inputContainerStyle={styles.inputFieldContainer}
            inputStyle={styles.inputField}
            value={swiftCode}
            onChangeText={(value: string) => {
              setSwiftCode(value.toUpperCase());
            }}
            placeholder="e.g., EBILAEAD"
            placeholderTextColor={colors.gray_2}
          />
          <Text style={styles.hintText}>
            Required for international transfer
          </Text>

          <InfoBanner
            containerbgColor={colors.lightBlue_7}
            containerborderColor={colors.lightBlue_6}
            containerMarginBottom={correctSize(13)}
            headingFamily={Fonts.Inter_SemiBold}
            descriptionFamily={Fonts.Inter_Regular}
            iconPadding={10}
            showIcon={true}
            iconBg={colors.blue_1}
            heading={'How Payments Work'}
            headingColor={colors.blue_2}
            description={
              "Brands pay upfront into secure escrow. Once you complete the job and it's confirmed, funds are released to your account within 2-3 business days."
            }
            descriptionColor={colors.blue_3}
          />
          <InfoBanner
            containerbgColor={colors.lightYellow}
            containerborderColor={colors.yellow}
            containerMarginBottom={correctSize(13)}
            headingFamily={Fonts.Inter_SemiBold}
            descriptionFamily={Fonts.Inter_Regular}
            iconPadding={10}
            icon={'shield-halved'}
            iconBg={colors.orange}
            heading={'Your Money is Protected'}
            headingColor={colors.darkBrown}
            description={
              'We never share your bank details with brands. All transactions are processed through our licensed payment partner with full PCI-DSS compliance.'
            }
            descriptionColor={colors.darkBrown_1}
          />
          <InfoBanner
            containerbgColor={colors.lightBlue_5}
            containerborderColor={colors.gray_5}
            containerMarginBottom={correctSize(13)}
            headingFamily={Fonts.Inter_SemiBold}
            descriptionFamily={Fonts.Inter_Regular}
            iconPadding={10}
            icon={'shield-halved'}
            heading={'Verification Required'}
            headingColor={colors.darkgray_1}
            description={
              "We'll verify your bank details with a small test deposit (AED 1) that will be refunded immediately. This ensures your account is active and ready."
            }
            descriptionColor={colors.gray_1}
          />
          <View style={styles.termContainer}>
            <TouchableOpacity
              style={styles.leftContainer}
              onPress={() => toggleConfirm()}
            >
              <Icons
                family={'MaterialIcons'}
                name={isConfirmed ? 'check-box' : 'check-box-outline-blank'}
                color={isConfirmed ? colors.darkGreen_2 : colors.black}
                size={20}
              />
            </TouchableOpacity>
            <View style={styles.rightContainer}>
              <Text style={styles.confirmationText}>
                I confirm that the bank account details provided are accurate
                and belong to me. I understand that incorrect information may
                delay payments.
              </Text>
            </View>
          </View>
        </View>
        <View style={btmContainer.bottomContainer}>
          <CustomButton
            title={'Continue to Verification'}
            fontSize={16}
            fontFamily={Fonts.Inter_SemiBold}
            backgroundColor={colors.primary}
            borderRadius={12}
            textTransform={'none'}
            onPress={() => addUserPaymentDetails()}
            loading={isLoading}
            disabled={
              !accountHolderName ||
              !iban ||
              !bankName ||
              !swiftCode ||
              !isConfirmed
            }
            addOpacity={
              !accountHolderName ||
              !iban ||
              !bankName ||
              !swiftCode ||
              !isConfirmed
            }
          />
          <Text style={styles.footerText}>
            You can update these details anytime in Settings
          </Text>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(24),
  },
  logoHeaderContainer: {
    marginTop: correctSize(20),
  },
  titleText: {
    fontSize: 30,
    color: colors.black,
    marginTop: correctSize(48),
    marginBottom: correctSize(4),
    fontFamily: Fonts.InriaSerif_Bold,
    lineHeight: 40,
    textTransform: 'capitalize',
  },
  subtitleText: {
    fontSize: 16,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(40),
  },
  hintText: {
    fontSize: 12,
    color: colors.gray_4,
    fontFamily: Fonts.Inter_Regular,
    marginBottom: correctSize(24),
  },
  labelText: {
    fontSize: 14,
    color: colors.darkgray_1,
    fontFamily: Fonts.InriaSerif_Bold,
    marginBottom: correctSize(11),
  },
  dropdown: {
    height: 56,
    borderColor: colors.gray,
    borderWidth: 1,
    borderRadius: 12,
    paddingRight: correctSize(20),
    paddingLeft: correctSize(12),
    paddingVertical: correctSize(12),
    backgroundColor: colors.white,
    marginBottom: correctSize(24),
  },
  termContainer: {
    flexDirection: 'row',
    marginBottom: correctSize(10),
  },
  rightContainer: {
    width: '95%',
  },
  leftContainer: {
    width: '6%',
  },
  confirmationText: {
    fontSize: 12,
    color: colors.gray_1,
    fontFamily: Fonts.Inter_Regular,
    marginLeft: correctSize(10),
  },
  footerText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    alignSelf: 'center',
    marginTop: correctSize(12),
  },

     // Input Styles
    inputContainer: {
        marginBottom: correctSize(8)
    },
    inputLabel: {
        fontSize: 14,
        fontFamily: Fonts.InriaSerif_Bold,
        marginBottom: correctSize(7),
        color: colors.black
    },
    inputFieldContainer: {
        height: 56,
        borderColor: colors.gray,
        borderRadius: 12,
        backgroundColor: colors.white,
        borderWidth: 2,
        paddingHorizontal: 16
    },
    inputField: {
        fontSize: 16,
        color: colors.black
    },
    
    
    // Dropdown Styles
    dropdownContainer: {
        backgroundColor: colors.white,
        borderColor: colors.gray,
        borderWidth: 1,
        borderRadius: 12
    },
    dropdownItemText: {
        color: colors.darkgray_1,
        textTransform: 'capitalize'
    },
    dropdownSelectedText: {
        color: colors.darkgray_1
    },
    dropdownPlaceholder: {
        color: colors.darkgray_1
    },
});
