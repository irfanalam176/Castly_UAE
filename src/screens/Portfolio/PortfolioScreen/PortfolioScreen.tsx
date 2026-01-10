import { Alert, FlatList, Image, ScrollView, TouchableOpacity, View } from 'react-native'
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
import { filesPresign, uploadBulkMedia } from '../../../api/ReadSection'
import { uploadToS3 } from '../../../utils/uploadToS3'
import {  launchImageLibrary } from 'react-native-image-picker';

type MediaType = {
    uri: string;
    fileName: string;
    type: string;
    fileSize?: number;
};

export default function PortfolioScreen({ navigation }: any) {
    const [data, setData] = useState<any>({})
    const [media, setMedia] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0)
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

     const pickImageOrVideo = async () => {
          const result = await launchImageLibrary({
            mediaType: 'mixed', // allow both images and videos
            selectionLimit: 1,
        });

        if (result.didCancel) return;
        if (result.errorCode) return console.error('Error:', result.errorMessage);

        const newMedia: MediaType[] = [];
        result.assets?.forEach(asset => {
            if (!asset.uri) return;

            // Check size limit
            if (asset.type?.startsWith('image') && asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
                console.log('Image too large, skipping');
                return;
            }
            if (asset.type?.startsWith('video') && asset.fileSize && asset.fileSize > 50 * 1024 * 1024) {
                console.log('Video too large, skipping');
                return;
            }

            newMedia.push({
                uri: asset.uri,
                fileName: asset.fileName || 'Unnamed',
                type: asset.type || 'image/jpeg',
                fileSize: asset.fileSize,
            });
        });

        setMedia(prev => [...prev, ...newMedia]);
        };
    
        const removeMedia = (index: number) => {
            setMedia(prev => prev.filter((_, i) => i !== index));
        };
        // Upload media sequentially
        const handleMediaUpload = async () => {
                if (media.length === 0) return;
                setLoading(true);
                const uploadedMedia: { url: string; type: string; fileType: string }[] = [];
    
                for (let i = 0; i < media.length; i++) {
                    const selectedMedia = media[i];
                    if (selectedMedia.type === 'image/jpg') return 'image/jpeg';
                    const payload = {
                        fileName: selectedMedia.fileName,
                        contentType: selectedMedia.type,
                        size: selectedMedia.fileSize,
                        acl: 'public-read',
                    };
    
                    await new Promise<void>((resolve, reject) => {
                        filesPresign({
                            payload,
                            resolve: async (res: any) => {
                                const { uploadUrl, key } = res.data;
                                await uploadToS3(uploadUrl, selectedMedia, percent => {
                                    setUploadProgress(Math.round(((i + percent / 100) / MAX_MEDIA) * 100));
                                });
                                // uploadedMedia.push({
                                //     url: key, // use S3 key
                                //     type: 'HEADSHOT',
                                //     fileType: media.type.startsWith('video') ? 'VIDEO' : 'IMAGE',
                                // });
                                resolve();
                            },
                            reject: (err: any) => {
                                console.log('Upload error:', err);
                                reject(err);
                            },
                        });
                    });
    
                }
    
                await uploadMediaToServer(uploadedMedia);// Call API after all uploads
                setLoading(false);
                setMedia([])
        };
    
        const uploadMediaToServer = async (mediaArray: { url: string; type: string; fileType: string }[]) => {
            uploadBulkMedia({
                payload: { media: mediaArray },
                resolve: (res: any) => {
                    console.log('Media saved on server:', res);
                    setLoading(false);
                },
                reject: (err: any) => {
                    console.log('Error saving media on server:', err);
                    setLoading(false);
                },
            });
        };
    

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.PaymentInfoScreen)
    }

    const renderMediaItem = ({ item }: any) => {
        const image = ROUTES.MEDIA_URL + item.url
        return (
            <View style={styles.mediaItem}>
                {item.fileType === 'IMAGE' ? (
                    <Image source={{ uri:image}} style={styles.mediaImage} />
                ) : (
                    <View style={styles.videoContainer}>
                        <Icons name="video" family="FontAwesome6" size={24} color={colors.white} />
                    </View>
                )}
            </View>
        )
    }

    const photoCount = media.filter(m => m.fileType === 'IMAGE').length;
const videoCount = media.filter(m => m.fileType === 'VIDEO').length;
        console.log('item', media?.length)

        const handleAlert = () => {
            Alert.alert('coming soon')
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
                                        label={media?.length}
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
                            label={"100%"}
                            fontSize={14}
                            fontFamily={Fonts.Inter_Regular}
                            color={colors.gray_4}
                            alignSelf={'center'}
                        />
                    </View>
                    <View style={styles.uploadBtnContainer}>
                        <CustomButton
                            title={ `Photos (${photoCount})`}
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
                            title={`Videos (${videoCount})`}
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
                        <TouchableOpacity style={styles.uploadIconContainer} 
                        onPress={() => handleAlert()}
                        >
                            <Icons
                                family={'FontAwesome6'}
                                name={'plus'}
                                color={colors.gray_1}
                                size={30}
                            />
                        </TouchableOpacity>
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
                    {/* <FlatList
                        data={media}
                        keyExtractor={(item) => item.id}
                        scrollEnabled={false}
                        renderItem={renderMediaItem}
                        style={{ marginBottom: 20}}
                        numColumns={2}
                        contentContainerStyle={{justifyContent:'space-between' }}
                    /> */}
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
                        description={'Use high-resolution images (min 1080px),Show variety: headshots, full body, action shots, Keep videos under 2 minutes and well-lit'}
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
                            disabled={true}
                            // onPress={handleNavigation}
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