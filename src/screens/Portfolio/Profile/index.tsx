import { ScrollView, View } from 'react-native'
import React, { useState } from 'react'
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
import Icons from '../../../components/vectorIcons/Icons'

export default function Profile({ navigation }: any) {
    const [fullName, setFullName] = useState('')
    const [gender, setGender] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState('')
    const [nationality, setNationality] = useState('')
    const [fullNameError, setFullNameError] = useState('')
    const [genderError, setGenderError] = useState('')
    const [dateOfBirthError, setDateOfBirthError] = useState('')
    const [nationalityError, setNationalityError] = useState('')
    const handleNavigation = () => {
        navigation.navigate(stackRoutes.UploadPhoto)
    }
    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <CustomText
                        label={'Tell Us About You'}
                        fontSize={30}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Help brands find the perfect match. Your basic information helps us recommend the right opportunities.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={40}
                    />
                    <CustomInput
                        withLabel={'Full Name *'}
                        leftIcon={true}
                        iconName={'user'}
                        iconFamily={'FontAwesome'}
                        iconColor={colors.gray_2}
                        iconSize={20}
                        fontSize={14}
                        color={colors.white}
                        inputColor={colors.white}
                        labelFontFamily={Fonts.Inter_Medium}
                        labelMarginBottom={4}
                        height={56}
                        borderColor={colors?.gray}
                        borderRadius={12}
                        backgroundColor={colors.white}
                        value={fullName}
                        onChangeText={setFullName}
                        placeholder={'Enter your full name'}
                        errorMessage={fullNameError}
                        borderWidth={2}
                        placeholderTextColor={colors?.gray_2}
                        paddingHorizontal={16}
                    />
                    <CustomText
                        label={'As it appears on your Emirates ID'}
                        fontSize={12}
                        color={colors.gray_4}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={25}
                    />
                    <CustomText
                        label={'Gender *'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginBottom={11}
                    />
                    <View style={styles.genderContainer}>
                        <View style={[styles.IconContainer, { marginEnd: 12 }]}>
                            <Icons
                                style={{ marginRight: 5 }}
                                family={'MaterialIcons'}
                                name={'male'}
                                color={colors.blue_1}
                                size={20}
                            />
                            <CustomText
                                label={'Male'}
                                fontSize={16}
                                color={colors.darkgray}
                                fontFamily={Fonts.Inter_Medium}
                            />
                        </View>
                        <View style={[styles.IconContainer, { marginEnd: 12 }]}>
                            <Icons
                                style={{ marginRight: 5 }}
                                family={'MaterialIcons'}
                                name={'female'}
                                color={colors.pink}
                                size={20}
                            />
                            <CustomText
                                label={'Female'}
                                fontSize={16}
                                color={colors.darkgray}
                                fontFamily={Fonts.Inter_Medium}
                            />
                        </View>
                        <View style={styles.IconContainer}>
                            <Icons
                                style={{ marginRight: 5 }}
                                family={'FontAwesome'}
                                name={'circle-o'}
                                color={colors.purple_1}
                                size={12}
                            />
                            <CustomText
                                label={'Other'}
                                fontSize={16}
                                color={colors.darkgray}
                                fontFamily={Fonts.Inter_Medium}
                            />
                        </View>
                    </View>
                    <CustomText
                        label={'Date of Birth *'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginTop={25}
                        marginBottom={7}
                    />
                    <CustomInput
                        leftIcon={true}
                        iconName={'calendar-o'}
                        iconFamily={'FontAwesome'}
                        iconColor={colors.gray_2}
                        iconSize={18}
                        fontSize={14}
                        color={colors.white}
                        inputColor={colors.white}
                        height={56}
                        borderColor={colors?.gray}
                        borderRadius={12}
                        backgroundColor={colors.white}
                        value={dateOfBirth}
                        onChangeText={setDateOfBirth}
                        placeholder={'mm/dd/yyyy'}
                        errorMessage={dateOfBirthError}
                        borderWidth={2}
                        placeholderTextColor={colors?.gray_2}
                        paddingHorizontal={16}
                    />
                    <CustomText
                        label={'You must be 18 years or older to join'}
                        fontSize={12}
                        color={colors.gray_4}
                        fontFamily={Fonts.Inter_Regular}
                        marginTop={8}
                    />
                    <CustomText
                        label={'Nationality *'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginTop={25}
                        marginBottom={7}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        containerMarginBottom={13}
                        headingFamily={Fonts.Inter_Medium}
                        descriptionFamily={Fonts.Inter_Regular}
                        showIcon={true}
                        iconPadding={10}
                        heading={'Why do we need this?'}
                        description={'Brands filter talent by age, gender, and nationality for role requirements. Accurate info increases your chances of being discovered.'}
                    />
                </View>
                <View style={btmContainer.bottomContainer}>
                   <CustomButton
                        title={'Continue'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        onPress={handleNavigation}
                    />
                      <CustomText
                        label={"All fields marked with* are required"}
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