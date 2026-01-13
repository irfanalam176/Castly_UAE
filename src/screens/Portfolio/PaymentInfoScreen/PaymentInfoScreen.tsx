import { Alert, ScrollView, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { stackRoutes } from '../../../navigation/screenIds'
import ScreenWrapper from '../../../components/layout/ScreenWrapper'
import LogoHeader from '../../../components/logoHeader/LogoHeader'
import CustomText from '../../../components/text/CustomText'
import { colors } from '../../../utils/colors'
import { Fonts } from '../../../assets/fonts'
import CustomInput from '../../../components/textInput/CustomInput'
import InfoBanner from '../../../components/infoBanner/InfoBanner'
import CustomButton from '../../../components/button/CustomButton'
import { btmContainer } from '../../../utils/layout'
import { styles } from './style'
import { Dropdown } from 'react-native-element-dropdown';
import Icons from '../../../components/vectorIcons/Icons'
import { BANK_LIST, SHIRT_SIZES } from '../../../utils/array'
import { addUserBankDetails } from '../../../api/ReadSection'
import { logout, fetchUserProfile } from '../../../redux/reducers/userSlice'
import { useDispatch, useSelector } from 'react-redux'
import { formatIban } from '../../../utils/validateIBAN'

export default function PaymentInfoScreen({ navigation }: any) {
    const [accountHolderName, setAccountHolderName] = useState('')
    const [iban, setIban] = useState('')
    const [bankName, setBankName] = useState('')
    const [swiftCode, setSwiftCode] = useState('')
    const [loading, setLoading] = useState(false)
    const [isConfirmed, setIsConfirmed] = useState(false);
    const dispatch = useDispatch()
     const {userData} = useSelector((state:any) => state.user)

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
            if(userData?.userBankAccounts[0]?.accountHolderName){
                const data = userData?.userBankAccounts[0]
                 setAccountHolderName(data?.accountHolderName)
                setIban(data?.accountHolderName)
                setBankName(data?.bankName)
                setSwiftCode(data?.swiftCode)
            }
    };

    const addUserPaymentDetails = async () => {
        setLoading(true);
        const payload = {
            accountHolderName: accountHolderName,
            iban: iban,
            bankName: bankName,
            swiftCode: swiftCode,
            isPrimary: true
        }
        addUserBankDetails({
            payload: payload,
            resolve: async (res: any) => {
                // const token = await AsyncStorage.getItem('isAuth')
                await dispatch(fetchUserProfile() as any)
                setLoading(false);
            },
            reject: (err: any) => {
                setLoading(false);
                console.log('error=======>>>>>', err);
            },
        });
    };


    const toggleConfirm = () => {
        setIsConfirmed(prev => !prev);
    };

    const handleNavigation = () => {
        // navigation.navigate(stackRoutes.PaymentInfoScreen)
    }
    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <CustomText
                        label={'Payment Details'}
                        fontSize={30}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Add your bank details to receive payments securely. Your information is encrypted and protected.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={40}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.green_2}
                        gradient={true}
                        gradientColor={[colors.green_3, colors.green_1]}
                        containerMarginBottom={13}
                        headingFamily={Fonts.Inter_Bold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        icon={'lock'}
                        iconBg={colors.darkGreen_2}
                        heading={'Bank-Level Security'}
                        headingColor={colors.darkGreen}
                        description={'Your banking information is encrypted with 256-bit SSL and never shared with brands. Payments are processed through secure escrow.'}
                        descriptionColor={colors.darkGreen_1}
                    />
                    <CustomInput
                        withLabel={'Account Holder Name'}
                        leftIcon={true}
                        iconName={'user'}
                        iconFamily={'FontAwesome6'}
                        iconColor={colors.gray_2}
                        iconSize={20}
                        fontSize={14}
                        color={colors.white}
                        inputColor={colors.white}
                        labelFontFamily={Fonts.InriaSerif_Bold}
                        labelMarginBottom={7}
                        height={56}
                        borderColor={colors?.gray}
                        borderRadius={12}
                        backgroundColor={colors.white}
                        value={accountHolderName}
                        onChangeText={setAccountHolderName}
                        placeholder={'Enter full name as per Emirates ID'}
                        // errorMessage={accountHolderNameError}
                        borderWidth={2}
                        placeholderTextColor={colors?.gray_2}
                        paddingHorizontal={16}
                        marginBottom={8}
                    />
                    <CustomText
                        label={'Must match the name on your bank account'}
                        fontSize={12}
                        color={colors.gray_4}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={24}
                    />
                    <CustomInput
                        withLabel={'IBAN Number'}
                        leftIcon={true}
                        iconName={'bank'}
                        iconFamily={'FontAwesome'}
                        iconColor={colors.gray_2}
                        iconSize={20}
                        fontSize={14}
                        color={colors.white}
                        inputColor={colors.white}
                        labelFontFamily={Fonts.InriaSerif_Bold}
                        labelMarginBottom={7}
                        height={56}
                        borderColor={colors?.gray}
                        borderRadius={12}
                        backgroundColor={colors.white}
                        value={iban}
                        onChangeText={(value: string) => setIban(formatIban(value))}
                        placeholder={'AE07 0331 2345 6789 0123 456'}
                        // errorMessage={ibanError}
                        borderWidth={2}
                        placeholderTextColor={colors?.gray_2}
                        paddingHorizontal={16}
                        marginBottom={8}
                    />
                    <CustomText
                        label={'UAE IBAN starts with AE followed by 21 digits'}
                        fontSize={12}
                        color={colors.gray_4}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={24}
                    />
                    <CustomText
                        label={'Bank Name'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginBottom={11}
                    />
                    <Dropdown
                        containerStyle={{ backgroundColor: colors.white, borderColor: colors.gray, borderWidth: 1, borderRadius: 12 }}
                        itemTextStyle={{ color: colors.darkgray_1, textTransform: 'capitalize' }}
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
                    <CustomInput
                        withLabel={'SWIFT/BIC Code'}
                        leftIcon={true}
                        iconName={'globe'}
                        iconFamily={'FontAwesome6'}
                        iconColor={colors.gray_2}
                        iconSize={20}
                        fontSize={14}
                        color={colors.white}
                        inputColor={colors.white}
                        labelFontFamily={Fonts.InriaSerif_Bold}
                        labelMarginBottom={7}
                        height={56}
                        borderColor={colors?.gray}
                        borderRadius={12}
                        backgroundColor={colors.white}
                        value={swiftCode}
                        onChangeText={(value: string) => { setSwiftCode(value.toUpperCase()) }}
                        placeholder={'e.g., EBILAEAD'}
                        // errorMessage={swiftCodeError}
                        borderWidth={2}
                        placeholderTextColor={colors?.gray_2}
                        paddingHorizontal={16}
                        marginBottom={8}
                    />
                    <CustomText
                        label={'Required for international transfer'}
                        fontSize={12}
                        color={colors.gray_4}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={24}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_7}
                        containerborderColor={colors.lightBlue_6}
                        containerMarginBottom={13}
                        headingFamily={Fonts.Inter_SemiBold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        showIcon={true}
                        iconBg={colors.blue_1}
                        heading={'How Payments Work'}
                        headingColor={colors.blue_2}
                        description={"Brands pay upfront into secure escrow. Once you complete the job and it's confirmed, funds are released to your account within 2-3 business days."}
                        descriptionColor={colors.blue_3}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightYellow}
                        containerborderColor={colors.yellow}
                        containerMarginBottom={13}
                        headingFamily={Fonts.Inter_SemiBold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        icon={'shield-halved'}
                        iconBg={colors.orange}
                        heading={'Your Money is Protected'}
                        headingColor={colors.darkBrown}
                        description={"We never share your bank details with brands. All transactions are processed through our licensed payment partner with full PCI-DSS compliance."}
                        descriptionColor={colors.darkBrown_1}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_5}
                        containerborderColor={colors.gray_5}
                        containerMarginBottom={13}
                        headingFamily={Fonts.Inter_SemiBold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        icon={'shield-halved'}
                        heading={'Verification Required'}
                        headingColor={colors.darkgray_1}
                        description={"We'll verify your bank details with a small test deposit (AED 1) that will be refunded immediately. This ensures your account is active and ready."}
                        descriptionColor={colors.gray_1}
                    />
                    <View style={styles.termContainer}>
                        <TouchableOpacity style={styles.leftContainer} onPress={() => toggleConfirm()}>
                            <Icons
                                family={'MaterialIcons'}
                                name={isConfirmed ? 'check-box' : 'check-box-outline-blank'}
                                color={isConfirmed ? colors.darkGreen_2 : colors.black}
                                size={20}
                            />
                        </TouchableOpacity>
                        <View style={styles.rightContainer}>
                            <CustomText
                                label={'I confirm that the bank account details provided are accurate and belong to me. I understand that incorrect information may delay payments.'}
                                fontSize={12}
                                color={colors.gray_1}
                                fontFamily={Fonts.Inter_Regular}
                                marginLeft={10}
                            />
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
                        loading={loading}
                        disabled={!accountHolderName || !iban || !bankName || !swiftCode || !isConfirmed}
                        addOpacity={!accountHolderName || !iban || !bankName || !swiftCode || !isConfirmed}
                    />
                    <CustomText
                        label={"You can update these details anytime in Settings"}
                        fontSize={12}
                        fontFamily={Fonts.Inter_Regular}
                        color={colors.gray_4}
                        alignSelf={'center'}
                        marginTop={12}
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}