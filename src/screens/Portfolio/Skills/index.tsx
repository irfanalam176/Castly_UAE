import { ScrollView, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { stackRoutes } from '../../../navigation/screenIds'
import ScreenWrapper from '../../../components/layout/ScreenWrapper'
import LogoHeader from '../../../components/logoHeader/LogoHeader'
import CustomText from '../../../components/text/CustomText'
import { colors } from '../../../utils/colors'
import { Fonts } from '../../../assets/fonts'
import InfoBanner from '../../../components/infoBanner/InfoBanner'
import CustomButton from '../../../components/button/CustomButton'
import { btmContainer } from '../../../utils/layout'
import { styles } from './style'
import Badge from '../../../components/badge/Badge'
import Icons from '../../../components/vectorIcons/Icons'
import { skills } from '../../../utils/array'
import { createBundleSkills } from '../../../api/ReadSection'
import { fetchUserProfile } from '../../../redux/reducers/userSlice'
import { useDispatch, useSelector } from 'react-redux'

export default function SkillsScreen({ navigation }: any) {
    const [fullName, setFullName] = useState('')
    const [gender, setGender] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState('')
    const [nationality, setNationality] = useState('')
    const [fullNameError, setFullNameError] = useState('')
    const [genderError, setGenderError] = useState('')
    const [dateOfBirthError, setDateOfBirthError] = useState('')
    const [nationalityError, setNationalityError] = useState('')
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const { userData } = useSelector((state: any) => state.user)

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        if (userData?.skills?.length > 0) {
            const existingSkillIds: string[] = [];

            skills.forEach(category => {
                category.subItem.forEach(sub => {
                    if (userData.skills.some((s: any) => s.skill === sub.title)) {
                        existingSkillIds.push(sub.id);
                    }
                });
            });

            setSelectedSkills(existingSkillIds);
        }
    };

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.PersonalInfoScreen);
    }


    const handleSkillsSelection = (id: string) => {
        setSelectedSkills(prev => {
            if (prev.includes(id)) {
                return prev.filter(item => item !== id)
            }
            // if (prev?.length >= 3) {
            //     return prev
            // }
            return [...prev, id]

        })
    }

    const sendSelectedSkills = async () => {
        setLoading(true);
        const selectedSkillObjects: any = [];

        skills.forEach(category => {
            category.subItem.forEach(sub => {
                if (selectedSkills.includes(sub.id)) {
                    selectedSkillObjects.push({
                        skill: sub.title,
                        skillCategory: category.heading
                    });
                }
            });
        });

        const payload = {
            skills: selectedSkillObjects
        };

        createBundleSkills({
            payload: payload,
            resolve: async (res: any) => {
                await dispatch(fetchUserProfile() as any);
                navigation.navigate(stackRoutes.PersonalInfoScreen)
                setLoading(false);
            },
            reject: (err: any) => {
                setLoading(false);
                console.log('error=======>>>>>', err);
            },
        });
    };

    const clearSkills = () => {
        setSelectedSkills([])
    }

    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <CustomText
                        label={'What Are Your Skills?'}
                        fontSize={30}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Select all the skills and talents you have. This helps brands find you for the right opportunities.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={32}
                    />
                    <View style={styles.selectedSkillContainer}>
                        <View style={styles.skillsWrapper}>
                            <View style={styles.skillsIcon}>
                                <Icons
                                    family={'FontAwesome6'}
                                    name={'check'}
                                    color={colors.purple}
                                    size={20}
                                />
                            </View>
                            <View style={styles.skillsTextContainer}>
                                <CustomText
                                    label={`${selectedSkills?.length} Skills Selected`}
                                    fontSize={14}
                                    color={colors.darkgray_1}
                                    fontFamily={Fonts.InriaSerif_Bold}
                                />
                                <CustomText
                                    label={'Select at least 3 skills'}
                                    fontSize={12}
                                    color={colors.gray_4}
                                    fontFamily={Fonts.Inter_Regular}
                                />
                            </View>
                        </View>
                        {selectedSkills?.length > 0 && (
                            <TouchableOpacity onPress={() => clearSkills()}>
                                <CustomText
                                    label={'Clear All'}
                                    fontSize={14}
                                    color={colors.red_1}
                                    fontFamily={Fonts.Inter_SemiBold}
                                    alignSelf={'center'}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                    {skills.map(item => (
                        <View style={styles.guideLines} key={item.id}>
                            <View style={styles.headingContainer}>
                                <View style={styles.headerIconWrapper}>
                                    {item.icon}
                                </View>
                                <CustomText
                                    label={item.heading}
                                    fontSize={18}
                                    fontFamily={Fonts.InriaSerif_Bold}
                                    color={colors.darkgray}
                                    marginLeft={12}
                                    alignSelf={'center'}
                                />
                            </View>
                            <View style={styles.subItemRow}>
                                {item.subItem.map(sub => {
                                    return (
                                        <TouchableOpacity style={[styles.subItem, { backgroundColor: selectedSkills.includes(sub.id) ? colors.primary : 'transparent' }]} key={sub.id}
                                            onPress={() => handleSkillsSelection(sub.id)}
                                        >
                                            {sub.icon && (
                                                <View >
                                                    {sub.icon}
                                                </View>
                                            )}
                                            <CustomText
                                                label={sub?.title}
                                                fontSize={14}
                                                fontFamily={Fonts.Inter_Medium}
                                                color={colors.darkgray}
                                                marginLeft={12}
                                            />
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </View>
                    ))}
                </View>
                <View style={btmContainer.bottomContainer}>
                    <CustomButton
                        title={'Continue'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        onPress={() => sendSelectedSkills()}
                        disabled={selectedSkills?.length < 3}
                        loading={loading}
                    />
                    <CustomText
                        label={'Select at least 3 skills to continue'}
                        fontSize={12}
                        fontFamily={Fonts.Inter_Regular}
                        color={colors.gray_4}
                        marginLeft={12}
                        alignSelf={'center'}
                        marginTop={12}
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}