import { Alert, FlatList, Image, ScrollView, TouchableOpacity, View, StyleSheet, Text, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import { stackRoutes } from '../../navigation/screenIds'
import ScreenWrapper from '../../components/layout/ScreenWrapper'
import LogoHeader from '../../components/comman/LogoHeader'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import InfoBanner from '../../components/comman/InfoBanner'
import CustomButton from '../../components/comman/CustomButton'
import { btmContainer } from '../../utils/layout'
import Icons from '../../components/vectorIcons/Icons'
import { ROUTES } from '../../services/routes'
import { uploadToS3 } from '../../utils/uploadToS3'
import { launchImageLibrary } from 'react-native-image-picker';
import Toast from 'react-native-toast-message'
import { useSelector } from 'react-redux'
import { correctSize } from '../../utils'

const { width } = Dimensions.get('window');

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
    const { userData } = useSelector((state: any) => state.user)
    console.log('data', userData)

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        if (userData?.media) {
            setMedia(userData?.media)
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

            // await new Promise<void>((resolve, reject) => {
            //     filesPresign({
            //         payload,
            //         resolve: async (res: any) => {
            //             const { uploadUrl, key } = res.data;
            //             await uploadToS3(uploadUrl, selectedMedia, percent => {
            //                 setUploadProgress(Math.round(((i + percent / 100) / MAX_MEDIA) * 100));
            //             });
            //             // uploadedMedia.push({
            //             //     url: key, // use S3 key
            //             //     type: 'HEADSHOT',
            //             //     fileType: media.type.startsWith('video') ? 'VIDEO' : 'IMAGE',
            //             // });
            //             resolve();
            //         },
            //         reject: (err: any) => {
            //             console.log('Upload error:', err);
            //             reject(err);
            //         },
            //     });
            // });

        }

        // await uploadMediaToServer(uploadedMedia);// Call API after all uploads
        setLoading(false);
        setMedia([])
    };

    // const uploadMediaToServer = async (mediaArray: { url: string; type: string; fileType: string }[]) => {
    //     uploadBulkMedia({
    //         payload: { media: mediaArray },
    //         resolve: (res: any) => {
    //             console.log('Media saved on server:', res);
    //             setLoading(false);
    //         },
    //         reject: (err: any) => {
    //             console.log('Error saving media on server:', err);
    //             setLoading(false);
    //         },
    //     });
    // };


    const handleNavigation = () => {
        navigation.navigate(stackRoutes.PaymentInfoScreen)
    }

    const renderMediaItem = ({ item }: any) => {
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

    const photoCount = media.filter(m => m.fileType === 'IMAGE').length;
    const videoCount = media.filter(m => m.fileType === 'VIDEO').length;
    const uploadedCountPercentage = media?.length / 20 * 100
    console.log('item', uploadedCountPercentage)

    const handleAlert = () => {
        Toast.show({
            type: 'info',
            text1: 'In progress',
            position: 'top',
        })
    }


    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <Text style={styles.mainHeading}>
                        Build Your Portfolio
                    </Text>
                    <Text style={styles.subHeading}>
                        Showcase your best work. Upload up to 20 high-quality images and videos to attract top brands.
                    </Text>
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
                                <Text style={styles.mediaUploadedText}>
                                    Media Uploaded
                                </Text>
                                <View style={styles.countContainer}>
                                    <Text style={styles.countText}>
                                        {media?.length}
                                    </Text>
                                    <Text style={styles.countMaxText}>
                                        / 20
                                    </Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.percentageTextContainer}>
                            <Text style={styles.percentageText}>
                                {uploadedCountPercentage}%
                            </Text>
                        </View>
                    </View>
                    <View style={styles.uploadBtnContainer}>
                        <CustomButton
                            title={`Photos (${photoCount})`}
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
                        <Text style={styles.uploadMainText}>
                            Add Photos or Videos
                        </Text>
                        <Text style={styles.uploadSubText}>
                            JPG, PNG, MP4 up to 50MB
                        </Text>
                    </View>
                    <FlatList
                        data={media}
                        keyExtractor={(item) => item.id}
                        scrollEnabled={false}
                        renderItem={renderMediaItem}
                        style={styles.flatListStyle}
                        numColumns={2}
                        contentContainerStyle={styles.flatListContent}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        containerMarginBottom={correctSize(13)}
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
    mediaInfoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: correctSize(22),
        borderWidth: 1,
        borderColor: colors.gray,
        borderRadius: 12
    },
    uploadContainer: {
        backgroundColor: colors.white,
        borderWidth: 2,
        borderStyle: 'dotted',
        borderColor: colors.blue_4,
        borderRadius: 12,
        paddingVertical: correctSize(6),
        marginBottom: correctSize(24)
    },
    uploadBtnContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: correctSize(24)
    },
    uploadIconContainer: {
        height: 56,
        width: 56,
        backgroundColor: colors.gray_3rgb,
        borderWidth: 2,
        borderRadius: 50,
        borderColor: colors.gray,
        marginBottom: correctSize(13),
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center'
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    photoIcon: {
        paddingHorizontal: correctSize(12),
        paddingVertical: correctSize(10),
        backgroundColor: colors.lightBlue_3,
        borderRadius: 12,
        marginEnd: correctSize(12)
    },
    photoContainer: {
        flexDirection: 'row'
    },
    countContainer: {
        flexDirection: 'row'
    },
    mediaItem: {
        width: width / 2 - 20,
        height: width / 2 - 20,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: colors.lightBlue_5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mediaImage: {
        width: 157,
        height: 157,
        borderRadius: 12,
        resizeMode: 'contain',
    },
    videoContainer: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mediaUploadedText: {
        fontSize: 14,
        fontFamily: Fonts.Inter_Medium,
        color: colors.gray_4
    },
    countText: {
        fontSize: 24,
        fontFamily: Fonts.Inter_Bold,
        color: colors.darkgray_1
    },
    countMaxText: {
        fontSize: 16,
        fontFamily: Fonts.Inter_Regular,
        color: colors.gray_3
    },
    percentageTextContainer: {
        borderWidth: 5,
        height: 64,
        width: 64,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50
    },
    percentageText: {
        fontSize: 14,
        fontFamily: Fonts.Inter_Regular,
        color: colors.gray_4,
    },
    uploadMainText: {
        fontSize: 16,
        fontFamily: Fonts.Inter_SemiBold,
        color: colors.darkgray_1,
        alignSelf: 'center',
        marginBottom: correctSize(3)
    },
    uploadSubText: {
        fontSize: 14,
        fontFamily: Fonts.Inter_Regular,
        color: colors.gray_4,
        alignSelf: 'center'
    },
    flatListStyle: {
        marginBottom: correctSize(20)
    },
    flatListContent: {
        justifyContent: 'space-between'
    }
})