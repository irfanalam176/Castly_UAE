import { FlatList, Image, ScrollView, View } from 'react-native'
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
import { ROUTES } from '../../../services/routes'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function PortfolioScreen({ navigation }: any) {
    const [data, setData] = useState<any>({})
    const [media, setMedia] = useState<any[]>([])
    const MAX_MEDIA = 20
    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        try {
            const token = await AsyncStorage.getItem('isAuth');
            const response = await fetch(`${ROUTES.BASE_URL}${ROUTES.portfolio}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });
            const data = await response.json();
            setData(data.data)
            setMedia(data.data.media || [])
        } catch (error) {
            console.error('Error fetching API key:', error);
            return null;
        }
    };

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.PaymentInfoScreen)
    }

    const renderMediaItem = ({ item }: any) => {
        console.log('item', ROUTES.MEDIA_URL + item.url)
        const image = ROUTES.MEDIA_URL + item.url
        return (
            <View style={styles.mediaItem}>
                {item.fileType === 'IMAGE' ? (
                    <Image source={{ uri: image }} style={styles.mediaImage} />
                ) : (
                    <View style={styles.videoContainer}>
                        <Icons name="video" family="FontAwesome6" size={24} color={colors.white} />
                    </View>
                )}
            </View>
        )
    }

    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <CustomText
                        label={'Build Your Portfolio'}
                        fontSize={30}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Showcase your best work. Upload up to 20 high-quality images and videos to attract top brands.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={40}
                    />
                    <View style={styles.mediaInfoContainer}>
                        <View style={styles.photoContainer}>
                            <View style={styles.photoIcon}>
                                <Icons
                                    family={'FontAwesome6'}
                                    name={'photo-film'}
                                    color={colors.gray_1}
                                    size={25}
                                />
                            </View>
                            <View>
                                <CustomText
                                    label={"Media Uploaded"}
                                    fontSize={14}
                                    fontFamily={Fonts.Inter_Medium}
                                    color={colors.gray_4}
                                />
                                <View style={styles.countContainer}>
                                    <CustomText
                                        label={"8"}
                                        fontSize={24}
                                        fontFamily={Fonts.Inter_Bold}
                                        color={colors.darkgray_1}
                                    />
                                    <CustomText
                                        label={"/ 20"}
                                        fontSize={16}
                                        fontFamily={Fonts.Inter_Regular}
                                        color={colors.gray_3}
                                    />
                                </View>
                            </View>
                        </View>
                        <CustomText
                            label={"40%"}
                            fontSize={14}
                            fontFamily={Fonts.Inter_Regular}
                            color={colors.gray_4}
                            alignSelf={'center'}
                        />
                    </View>
                    <View style={styles.uploadBtnContainer}>
                        <CustomButton
                            title={'Photos'}
                            color={colors.white}
                            fontSize={14}
                            fontFamily={Fonts.Inter_SemiBold}
                            backgroundColor={colors.gray_1}
                            borderRadius={12}
                            textTransform={'none'}
                            width={'48%'}
                            leftIcon={true}
                            iconName={'folder-open'}
                            iconColor={colors.white}
                            iconFamily={"FontAwesome6"}
                            iconSize={16}
                        />
                        <CustomButton
                            title={'Videos'}
                            fontSize={14}
                            fontFamily={Fonts.Inter_SemiBold}
                            borderWidth={1}
                            borderColor={colors.gray}
                            borderRadius={12}
                            textTransform={'none'}
                            width={'48%'}
                            leftIcon={true}
                            iconName={'video'}
                            iconColor={colors.black}
                            iconFamily={"FontAwesome6"}
                            iconSize={16}
                        />
                    </View>
                    <View style={styles.uploadContainer}>
                        <View style={styles.uploadIconContainer}>
                            <Icons
                                family={'FontAwesome6'}
                                name={'plus'}
                                color={colors.gray_1}
                                size={30}
                            />
                        </View>
                        <CustomText
                            label={"Add Photos or Videos"}
                            fontSize={16}
                            fontFamily={Fonts.Inter_SemiBold}
                            color={colors.darkgray_1}
                            alignSelf={'center'}
                            marginBottom={3}
                        />
                        <CustomText
                            label={"JPG, PNG, MP4 up to 50MB"}
                            fontSize={14}
                            fontFamily={Fonts.Inter_Regular}
                            color={colors.gray_4}
                            alignSelf={'center'}
                        />
                    </View>
                    <FlatList
                        data={media}
                        keyExtractor={(item) => item.id}
                        renderItem={renderMediaItem}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={{ marginBottom: 20 }}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        containerMarginBottom={13}
                        headingFamily={Fonts.Inter_Bold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        iconColor={colors.gray_1}
                        iconBg={colors.lightBlue_3}
                        heading={'Portfolio Tips'}
                        description={'Brands often need specific measurements for wardrobe fitting. Adding these details helps you match with more opportunities.'}
                    />
                </View>
                <View style={btmContainer.bottomContainer}>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title={'Save Draft'}
                            width={'47%'}
                            fontSize={16}
                            fontFamily={Fonts.Inter_SemiBold}
                            borderWidth={1}
                            borderColor={colors.gray}
                            borderRadius={12}
                            textTransform={'none'}
                            onPress={handleNavigation}
                        />
                        <CustomButton
                            title={'Continue'}
                            fontSize={16}
                            width={'47%'}
                            fontFamily={Fonts.Inter_SemiBold}
                            backgroundColor={colors.primary}
                            borderRadius={12}
                            textTransform={'none'}
                            onPress={handleNavigation}
                        />
                    </View>
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}