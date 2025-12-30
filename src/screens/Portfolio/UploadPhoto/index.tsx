import { ScrollView, View } from 'react-native'
import React, { useState } from 'react'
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

export default function UploadPhoto({ navigation }: any) {
    const [fullName, setFullName] = useState('')
    const [gender, setGender] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState('')
    const [nationality, setNationality] = useState('')
    const [fullNameError, setFullNameError] = useState('')
    const [genderError, setGenderError] = useState('')
    const [dateOfBirthError, setDateOfBirthError] = useState('')
    const [nationalityError, setNationalityError] = useState('')
    const [uploadedCount, setUploadedCount] = useState(0);
    const TOTAL_PHOTOS = 3;
    const guidelines = [
        {
            id: 1,
            guide: 'Use natural lighting or studio setup',
            iconName: 'checkmark'
        },
        {
            id: 2,
            guide: 'Keep background simple and clean',
            iconName: 'checkmark'
        },
        {
            id: 3,
            guide: 'Face clearly visible, no sunglasses',
            iconName: 'checkmark'
        },
        {
            id: 4,
            guide: 'Professional attire for headshot',
            iconName: 'checkmark'
        },
        {
            id: 5,
            guide: 'No filters, heavy editing, or group photos',
            iconName: 'close'
        },
        {
            id: 6,
            guide: 'Avoid blurry or low-quality images',
            iconName: 'close'
        },
    ]
    const handleNavigation = () => {
        if (uploadedCount < TOTAL_PHOTOS) {
            setUploadedCount(prev => prev + 1);
        } else {
            navigation.navigate(stackRoutes.SignUp);
        }
    }
    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <CustomText
                        label={'Upload Your Photos'}
                        fontSize={30}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Add professional photos to help brands discover you. High-quality images increase your chances by 5x.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={32}
                    />
                    <InfoBanner
                        gradient={true}
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        headingFamily={Fonts.Inter_Medium}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        heading={'Photo Tips'}
                        description={'Use good lighting, clear backgrounds, and professional attire. Avoid filters and heavy editing.'}
                    />
                    <View style={styles.requiredPhotoContainer}>
                        <CustomText
                            label={"Required Photos"}
                            fontSize={18}
                            fontFamily={Fonts.InriaSerif_Bold}
                            color={colors.darkgray_1}
                            alignSelf={'center'}
                        />
                        <Badge
                            bgColor={colors.lightBlue_2}
                            title={'3 Required'}
                            titleColor={colors.purple}
                            titleFamily={Fonts.Inter_SemiBold}
                        />
                    </View>
                    <View style={styles.uploadPhotoContainer}>
                        <View style={styles.headerContainer}>
                            <View style={styles.headerIconContainer}>
                                <View style={[styles.headerIcon, {
                                    backgroundColor: uploadedCount === 1 ? colors.lightBlue_4 :
                                        uploadedCount === 2 ? colors.gray :
                                            uploadedCount === 3 ? colors.gray_1 :
                                                colors.lightBlue_2
                                }]}>
                                    <Icons
                                        family={'FontAwesome6'}
                                        name={uploadedCount === 1 ? 'person' : uploadedCount === 2 ? 'shirt' : uploadedCount === 3 ? 'video' : 'user'}
                                        color={uploadedCount === 3 ? colors.white : colors.gray_1}
                                        size={18}
                                    />
                                </View>
                                <View style={styles.headerText}>
                                    <CustomText
                                        label={uploadedCount === 1 ? 'Full Body' : uploadedCount === 2 ? "Casual Photo" : uploadedCount === 3 ? "Short Video" : "Headshot"}
                                        fontSize={14}
                                        fontFamily={Fonts.InriaSerif_Bold}
                                        color={colors.darkgray_1}
                                    />
                                    <CustomText
                                        label={uploadedCount === 1 ? "Head to toe visible" : uploadedCount === 2 ? "Natural, everyday look" : uploadedCount === 3 ? "30-60 seconds max" : "Face clearly visible"}
                                        fontSize={12}
                                        fontFamily={Fonts.Inter_Regular}
                                        color={colors.gray_4}
                                    />
                                </View>
                            </View>
                            <View style={styles.astericContainer}>
                                <Icons
                                    family={'FontAwesome6'}
                                    name={'asterisk'}
                                    color={colors.white}
                                    size={12}
                                />
                            </View>
                        </View>
                        {uploadedCount === 3 &&
                            <InfoBanner
                                gradient={true}
                                containerbgColor={colors.lightBlue_2}
                                containerborderColor={colors.lightBlue_3}
                                headingFamily={Fonts.Inter_Medium}
                                descriptionFamily={Fonts.Inter_Regular}
                                showIcon={true}
                                iconHeight={20}
                                iconWidth={20}
                                description={'Introduce yourself, mention your skills, and why brands should hire you. Stand out with personality!'}
                                containerMarginBottom={16}
                            />
                        }
                        <View style={styles.uploadContainer}>
                            <View style={styles.uploadIconContainer}>
                                <Icons
                                    family={'FontAwesome'}
                                    name={'cloud-upload'}
                                    color={colors.gray_3}
                                    size={30}
                                />
                            </View>
                            <CustomText
                                label={uploadedCount === 3 ? "Upload or record video" :"Drag & drop or tap to upload"}
                                fontSize={14}
                                fontFamily={Fonts.InriaSerif_Bold}
                                color={colors.darkgray_1}
                                alignSelf={'center'}
                                marginBottom={3}
                            />
                            <CustomText
                                label={uploadedCount === 3 ? "MP4, MOV up to 50MB" : "JPG, PNG up to 10MB"}
                                fontSize={12}
                                fontFamily={Fonts.Inter_Regular}
                                color={colors.gray_4}
                                alignSelf={'center'}
                                marginBottom={16}
                            />
                            <View style={styles.uploadBtnContainer}>
                                <CustomButton
                                    title={'Browse'}
                                    fontSize={14}
                                    fontFamily={Fonts.Inter_SemiBold}
                                    backgroundColor={uploadedCount === 3 ? colors.white : colors.primary}
                                    borderRadius={12}
                                     borderWidth={uploadedCount === 3 && 2}
                                    borderColor={uploadedCount === 3 && colors.darkgray}
                                    textTransform={'none'}
                                    width={'48%'}
                                    leftIcon={true}
                                    iconName={'folder-open'}
                                    iconColor={colors.black}
                                    iconFamily={"FontAwesome6"}
                                    iconSize={16}
                                />
                                <CustomButton
                                    title={uploadedCount === 3 ? 'Record':'Camera'}
                                    fontSize={14}
                                    fontFamily={Fonts.Inter_SemiBold}
                                    backgroundColor={uploadedCount === 3 ?  colors.primary :colors.white}
                                    borderWidth={uploadedCount === 3 ? 0 : 1}
                                    borderColor={colors.gray}
                                    borderRadius={12}
                                    textTransform={'none'}
                                    width={'48%'}
                                    leftIcon={true}
                                    iconName={uploadedCount === 3 ? 'video' : 'camera'}
                                    iconColor={colors.black}
                                    iconFamily={"FontAwesome6"}
                                    iconSize={16}
                                />
                            </View>
                        </View>
                    </View>
                    <View style={styles.guidelinesContainer}>
                        <View style={styles.guideLineHeader}>
                            <View style={styles.iconContainer}>
                                <Icons
                                    family={'FontAwesome6'}
                                    name={'circle-check'}
                                    color={colors.green}
                                    size={18}
                                />
                            </View>
                            <CustomText
                                label={'Photo Guidelines'}
                                fontSize={14}
                                fontFamily={Fonts.Inter_SemiBold}
                                color={colors.darkgray}
                                marginLeft={12}
                                alignSelf={'center'}
                            />
                        </View>
                        {guidelines.map(item => (
                            <View style={styles.guideLines}>
                                <Icons
                                    family={'Ionicons'}
                                    name={item.iconName}
                                    color={item?.iconName === 'checkmark' ? colors.green : colors.red}
                                    size={16}
                                />
                                <CustomText
                                    label={item.guide}
                                    fontSize={14}
                                    fontFamily={Fonts.Inter_Regular}
                                    color={colors.darkgray}
                                    marginLeft={12}
                                />
                            </View>
                        ))}
                    </View>
                </View>
                <View style={btmContainer.bottomContainer}>
                    <View style={styles.progress}>
                        <View style={styles.progressContainer}>
                            <CustomText
                                label={'Upload Progress'}
                                fontSize={12}
                                fontFamily={Fonts.Inter_SemiBold}
                                color={colors.darkgray}
                                alignSelf={'center'}
                            />
                            <CustomText
                                label={`${uploadedCount}/${TOTAL_PHOTOS}`}
                                fontSize={12}
                                fontFamily={Fonts.Inter_SemiBold}
                                color={colors.darkgray}
                                alignSelf={'center'}
                            />
                        </View>
                        <View style={styles.progressBarBackground}>
                            <View
                                style={[
                                    styles.progressBarFill,
                                    { width: `${(uploadedCount / TOTAL_PHOTOS) * 100}%` },
                                ]}
                            />
                        </View>
                    </View>
                    <CustomButton
                        title={'Continue to Next Step'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        onPress={handleNavigation}
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}