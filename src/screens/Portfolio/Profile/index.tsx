import { ScrollView, TouchableOpacity, View } from 'react-native'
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
import Icons from '../../../components/vectorIcons/Icons'
import { Dropdown } from 'react-native-element-dropdown'
import { countries, PANTS_SIZES } from '../../../utils/array'
import { addUserData } from '../../../api/ReadSection'
import DatePicker from 'react-native-date-picker'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserProfile, setProfile } from '../../../redux/reducers/userSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ROUTES } from '../../../services/routes'

export default function Profile({ navigation }: any) {
    const [fullName, setFullName] = useState('')
    const [gender, setGender] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null)
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [nationality, setNationality] = useState('')
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const {userData} = useSelector((state:any) => state.user)

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
            if(userData?.name){
                 setFullName(userData?.name)
                setGender(userData?.gender)
                setDateOfBirth(new Date(userData?.dob))
                setNationality(userData?.nationality)
            }
    };

    const handleUserData = async () => {
        const dob = dateOfBirth?.toISOString().split('T')[0]
        setLoading(true);
        const payload = {
            name: fullName,
            gender: gender,
            dob: dob,
            nationality: nationality
        };

        addUserData({
            payload: payload,
            resolve: async (res: any) => {
                  await dispatch(fetchUserProfile() as any);
                navigation.navigate(stackRoutes.UploadPhoto)
                dispatch(setProfile(false))
                setLoading(false);
            },
            reject: (err: any) => {
                setLoading(false);
                console.log('error=======>>>>>', err);
            },
        });
    };

    const handleGenderSelection = (selectedItem: any) => {
        setGender(selectedItem)
    }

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
                        <TouchableOpacity style={[styles.IconContainer, { marginEnd: 12, backgroundColor: gender === 'male' ? colors.primary : 'transparent' }]}
                            onPress={() => handleGenderSelection('male')}>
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
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.IconContainer, { marginEnd: 12, backgroundColor: gender === 'female' ? colors.primary : 'transparent' }]} onPress={() => handleGenderSelection('female')}>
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
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.IconContainer, { backgroundColor: gender === 'other' ? colors.primary : 'transparent' }]} onPress={() => handleGenderSelection('other')}>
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
                        </TouchableOpacity>
                    </View>
                    <CustomText
                        label={'Date of Birth *'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginTop={25}
                        marginBottom={7}
                    />
                    {/* <CustomInput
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
                    />  */}
                    <TouchableOpacity
                        onPress={() => setShowDatePicker(true)}
                        style={[
                            styles.IconContainer,
                            {
                                justifyContent:
                                    // !dateOfBirth ? 
                                    'space-between',
                                // : 'flex-start',
                                paddingHorizontal: 16, backgroundColor: colors.white
                            },
                        ]}
                    >
                        <View style={styles.dateContainer}>
                            <Icons family={'FontAwesome'} name={'calendar-o'} color={colors.gray_2} size={18} style={{ marginRight: 5 }} />
                            <CustomText
                                label={dateOfBirth ? dateOfBirth.toLocaleDateString() : 'mm/dd/yyyy'}
                                fontSize={14}
                                color={dateOfBirth ? colors.darkgray_1 : colors.gray_2}
                                marginLeft={20}
                            />
                        </View>
                        {/* {!dateOfBirth && */}
                        <Icons family={'FontAwesome'} name={'calendar-o'} color={colors.black} size={18} style={{ marginRight: 5 }} />
                        {/* } */}
                    </TouchableOpacity>
                    {showDatePicker && (
                        <DatePicker
                            modal
                            mode="date"
                            open={showDatePicker}
                            date={dateOfBirth || new Date()}
                            maximumDate={new Date()}
                            onConfirm={(date: any) => {
                                setShowDatePicker(false)
                                setDateOfBirth(date)
                            }}
                            onCancel={() => setShowDatePicker(false)}
                        />
                    )}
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
                    <Dropdown
                        containerStyle={{ backgroundColor: colors.white, borderColor: colors.gray, borderWidth: 1, borderRadius: 12 }}
                        itemTextStyle={{ color: colors.darkgray_1, textTransform: 'capitalize' }}
                        selectedTextStyle={{ color: colors.darkgray_1 }}
                        style={[styles.dropdown, { marginBottom: 20 }]}
                        data={countries}
                        labelField="label"
                        valueField="value"
                        placeholder="Select your nationality"
                        placeholderStyle={{ color: colors.darkgray_1 }}
                        value={nationality}
                        onChange={(item) => setNationality(item?.value)}
                        iconColor={colors.black}
                        activeColor={colors.gray}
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
                        onPress={() => handleUserData()}
                        loading={loading}
                        disabled={!fullName || !gender || !dateOfBirth || !nationality}
                        addOpacity={!fullName || !gender || !dateOfBirth || !nationality}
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