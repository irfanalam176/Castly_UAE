import { ScrollView, TouchableOpacity, View, StyleSheet, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { stackRoutes } from '../../navigation/screenIds'
import ScreenWrapper from '../../components/layout/ScreenWrapper'
import LogoHeader from '../../components/comman/LogoHeader'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import CustomInput from '../../components/comman/CustomInput'
import InfoBanner from '../../components/comman/InfoBanner'
import CustomButton from '../../components/comman/CustomButton'
import { btmContainer } from '../../utils/layout'
import Icons from '../../components/vectorIcons/Icons'
import { Dropdown } from 'react-native-element-dropdown'
import { countries, PANTS_SIZES } from '../../utils/array'
import DatePicker from 'react-native-date-picker'
import { useDispatch, useSelector } from 'react-redux'
import { setProfile } from '../../redux/reducers/userSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ROUTES } from '../../services/routes'
import { inputIcons } from '../../utils/iconConfig'
import { GlobalStyles } from '../../utils/globalStyles'
import { useAddUserDataMutation, useGetProfileQuery } from '../../services/profileAPI'
import Toast from 'react-native-toast-message'
import { correctSize } from '../../utils'
import InfoIcon from '../../assets/svg/portfolio/InfoIcon'

export default function Profile({ navigation }: any) {
    const [fullName, setFullName] = useState('')
    const [gender, setGender] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null)
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [nationality, setNationality] = useState('')
    const [loading, setLoading] = useState(false)
    const [ageError, setAgeError] = useState(false)
    const dispatch = useDispatch()
    const { userData } = useSelector((state: any) => state.user)
    const [addUserData, { isLoading, error, data }] = useAddUserDataMutation()
    const { data:profileData, isError } = useGetProfileQuery();

    // useEffect(() => {
    //     getUserData()
    // }, [])

    // const getUserData = async () => {
    //     if (userData?.name) {
    //         setFullName(userData?.name)
    //         setGender(userData?.gender)
    //         setDateOfBirth(new Date(userData?.dob))
    //         setNationality(userData?.nationality)
    //     }
    // };

    useEffect(() => {
  if (profileData) {
    setFullName(profileData?.data.name || '');
    setGender(profileData?.data.gender || '');
    setDateOfBirth(profileData?.data.dob ? new Date(profileData?.data.dob) : null);
    setNationality(profileData?.data.nationality || '');
  }
}, [profileData]);

    // Function to check if user is 18 or older
    const isUserAdult = (dob: Date | null): boolean => {
        if (!dob) return false;
        
        const today = new Date();
        const birthDate = new Date(dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        return age >= 18;
    };

    const handleUserData = async () => {
        const dob = dateOfBirth?.toISOString().split('T')[0]
        try {
            const payload = {
                name: fullName,
                gender: gender,
                dob: dob,
                nationality: nationality
            };
            const res: any = await addUserData(payload).unwrap();
            // if (res) {
                // await dispatch(fetchUserProfile() as any);
                navigation.navigate(stackRoutes.UploadPhoto)
                dispatch(setProfile(false))
            // }

        } catch (err: any) {
            console.log('API Error:', err);
            Toast.show({
                type: 'error',
                text1: 'Profile Creation Failed',
                text2: err?.data?.message || err?.error || err.message,
            });
        }
    };

    const handleGenderSelection = (selectedItem: any) => {
        setGender(selectedItem)
    }

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.UploadPhoto)
    }

    const handleDateConfirm = (date: Date) => {
        setShowDatePicker(false);
        setDateOfBirth(date);
        
        // Check if user is under 18
        if (!isUserAdult(date)) {
            setAgeError(true);
        } else {
            setAgeError(false);
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <Text style={styles.mainHeading}>
                        Tell Us About You
                    </Text>
                    <Text style={styles.subHeading}>
                        Help brands find the perfect match. Your basic information helps us recommend the right opportunities.
                    </Text>

                    {/* Full Name Input */}
                    <CustomInput
                        label="Full Name *"
                        leftIcon={inputIcons.user}
                        containerStyle={styles.inputContainer}
                        labelStyle={styles.inputLabel}
                        inputContainerStyle={styles.inputFieldContainer}
                        inputStyle={styles.inputField}
                        value={fullName}
                        onChangeText={setFullName}
                        placeholder="Enter your full name"
                        placeholderTextColor={colors.gray_2}
                    />

                    <Text style={styles.helperText}>
                        As it appears on your Emirates ID
                    </Text>

                    <Text style={styles.labelText}>
                        Gender{' '}
                        <Text style={GlobalStyles.asteric}>*</Text>
                    </Text>

                    <View style={styles.genderContainer}>
                        <TouchableOpacity
                            style={[
                                styles.IconContainer,
                                styles.genderOption,
                                gender === 'male' && styles.selectedGender
                            ]}
                            onPress={() => handleGenderSelection('male')}
                        >
                            <Icons
                                style={styles.genderIcon}
                                family={'MaterialIcons'}
                                name={'male'}
                                color={colors.blue_1}
                                size={20}
                            />
                            <Text style={styles.genderText}>
                                Male
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.IconContainer,
                                styles.genderOption,
                                gender === 'female' && styles.selectedGender
                            ]}
                            onPress={() => handleGenderSelection('female')}
                        >
                            <Icons
                                style={styles.genderIcon}
                                family={'MaterialIcons'}
                                name={'female'}
                                color={colors.pink}
                                size={20}
                            />
                            <Text style={styles.genderText}>
                                Female
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.IconContainer,
                                gender === 'other' && styles.selectedGender
                            ]}
                            onPress={() => handleGenderSelection('other')}
                        >
                            <Icons
                                style={styles.genderIcon}
                                family={'FontAwesome'}
                                name={'circle-o'}
                                color={colors.purple_1}
                                size={12}
                            />
                            <Text style={styles.genderText}>
                                Other
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.labelTextWithMargin}>
                        Date of Birth{' '}
                        <Text style={GlobalStyles.asteric}>*</Text>
                    </Text>

                    <TouchableOpacity
                        onPress={() => setShowDatePicker(true)}
                        style={[
                            styles.IconContainer,
                            styles.datePickerContainer,
                            ageError && styles.datePickerError
                        ]}
                    >
                        <View style={styles.dateContainer}>
                            <Icons
                                family={'FontAwesome'}
                                name={'calendar-o'}
                                color={colors.gray_2}
                                size={18}
                                style={styles.dateIcon}
                            />
                            <Text style={[
                                styles.dateText,
                                !dateOfBirth && styles.datePlaceholder
                            ]}>
                                {dateOfBirth ? dateOfBirth.toLocaleDateString() : 'mm/dd/yyyy'}
                            </Text>
                        </View>
                        <Icons
                            family={'FontAwesome'}
                            name={'calendar-o'}
                            color={colors.black}
                            size={18}
                            style={styles.dateIcon}
                        />
                    </TouchableOpacity>

                    {showDatePicker && (
                        <DatePicker
                            modal
                            mode="date"
                            open={showDatePicker}
                            date={dateOfBirth || new Date()}
                            maximumDate={new Date()}
                            onConfirm={handleDateConfirm}
                            onCancel={() => setShowDatePicker(false)}
                        />
                    )}

                    {ageError ? (
                        <Text style={styles.errorText}>
                            You must be 18 years or older to join
                        </Text>
                    ) : (
                        <Text style={styles.ageRequirementText}>
                            You must be 18 years or older to join
                        </Text>
                    )}

                    <Text style={styles.labelTextWithMargin}>
                        Nationality{' '}
                        <Text style={GlobalStyles.asteric}>*</Text>
                    </Text>

                    <Dropdown
                        containerStyle={styles.dropdownContainer}
                        itemTextStyle={styles.dropdownItemText}
                        selectedTextStyle={styles.dropdownSelectedText}
                        style={styles.dropdown}
                        data={countries}
                        labelField="label"
                        valueField="value"
                        placeholder="Select your nationality"
                        placeholderStyle={styles.dropdownPlaceholder}
                        value={nationality}
                        onChange={(item) => setNationality(item?.value)}
                        iconColor={colors.black}
                        activeColor={colors.gray}
                    />

                    <InfoBanner
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        containerMarginBottom={correctSize(13)}
                        headingFamily={Fonts.Inter_Medium}
                        descriptionFamily={Fonts.Inter_Regular}
                        showIcon={true}
                        svgIcon={<InfoIcon/>}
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
                        loading={isLoading}
                        disabled={!fullName || !gender || !dateOfBirth || !nationality || ageError}
                        addOpacity={!fullName || !gender || !dateOfBirth || !nationality || ageError}
                    />

                    <Text style={styles.requiredFieldsText}>
                        All fields marked with{' '}
                        <Text style={GlobalStyles.asteric}>*</Text>
                        {' '}are required
                    </Text>
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}

const styles = StyleSheet.create({
    body: {
        paddingHorizontal: correctSize(24)
    },
    logoHeaderContainer: {
        marginTop: correctSize(20)
    },
    mainHeading: {
        fontSize: 30,
        color: colors.black,
        marginTop: correctSize(48),
        marginBottom: correctSize(4),
        fontFamily: Fonts.InriaSerif_Bold,
        lineHeight: 40,
        textTransform: 'capitalize'
    },
    subHeading: {
        fontSize: 16,
        color: colors.gray_1,
        fontFamily: Fonts.Inter_Regular,
        marginBottom: correctSize(40)
    },
    // Input Styles
    inputContainer: {
        marginBottom: correctSize(8)
    },
    inputLabel: {
        fontSize: 14,
        fontFamily: Fonts.Inter_Medium,
        marginBottom: correctSize(4),
        color: colors.black
    },
    inputFieldContainer: {
        height: 56,
        borderColor: colors.gray,
        borderRadius: 12,
        backgroundColor: colors.white,
        borderWidth: 2,
        paddingHorizontal: correctSize(16)
    },
    inputField: {
        fontSize: 16,
        color: colors.black
    },

    // Other Styles
    helperText: {
        fontSize: 12,
        color: colors.gray_4,
        fontFamily: Fonts.Inter_Regular,
        marginBottom: correctSize(25),
        lineHeight: 16
    },
    labelText: {
        fontSize: 14,
        color: colors.darkgray_1,
        fontFamily: Fonts.InriaSerif_Bold,
        marginBottom: correctSize(11)
    },
    labelTextWithMargin: {
        fontSize: 14,
        color: colors.darkgray_1,
        fontFamily: Fonts.InriaSerif_Bold,
        marginTop: correctSize(25),
        marginBottom: correctSize(7)
    },
    genderContainer: {
        flexDirection: 'row'
    },
    IconContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: correctSize(20),
        paddingVertical: correctSize(16),
        borderWidth: 2,
        borderColor: colors.gray,
        borderRadius: 12
    },
    genderOption: {
        marginEnd: correctSize(12)
    },
    selectedGender: {
        backgroundColor: colors.primary
    },
    genderIcon: {
        marginRight: correctSize(5)
    },
    genderText: {
        fontSize: 16,
        color: colors.darkgray,
        fontFamily: Fonts.Inter_Medium
    },
    datePickerContainer: {
        justifyContent: 'space-between',
        paddingHorizontal: correctSize(16),
        backgroundColor: colors.white
    },
    datePickerError: {
        borderColor: colors.red || '#FF0000',
    },
    dateContainer: {
        flexDirection: 'row'
    },
    dateIcon: {
        marginRight: correctSize(5)
    },
    dateText: {
        fontSize: 14,
        color: colors.darkgray_1,
        marginLeft: correctSize(20)
    },
    datePlaceholder: {
        color: colors.gray_2
    },
    ageRequirementText: {
        fontSize: 12,
        color: colors.gray_4,
        fontFamily: Fonts.Inter_Regular,
        marginTop: correctSize(8)
    },
    errorText: {
        fontSize: 12,
        color: colors.red || '#FF0000',
        fontFamily: Fonts.Inter_Medium,
        marginTop: correctSize(8)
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
        marginBottom: correctSize(20)
    },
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
    bottomContainer: {
        backgroundColor: colors.lightBlue_1
    },
    requiredFieldsText: {
        fontSize: 12,
        fontFamily: Fonts.Inter_Regular,
        color: colors.gray_4,
        alignSelf: 'center',
        marginTop: correctSize(12)
    }
})