import { Alert, ScrollView, TouchableOpacity, View, StyleSheet, Text, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { stackRoutes } from '../../navigation/screenIds'
import ScreenWrapper from '../../components/layout/ScreenWrapper'
import LogoHeader from '../../components/comman/LogoHeader'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import InfoBanner from '../../components/comman/InfoBanner'
import CustomButton from '../../components/comman/CustomButton'
import { btmContainer } from '../../utils/layout'
import Badge from '../../components/comman/Badge'
import Icons from '../../components/vectorIcons/Icons'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { guidelines } from '../../utils/array'
import { uploadToS3 } from '../../utils/uploadToS3'
import { useDispatch, useSelector } from 'react-redux'
import { useFilesPresignMutation, useGetProfileQuery, useUploadBulkMediaMutation } from '../../services/profileAPI'
import { correctSize } from '../../utils'

type MediaType = {
    uri: string;
    fileName: string;
    type: string;
    fileSize?: number;
};

export default function UploadPhoto({ navigation }: any) {
    const [selectedMedia, setSelectedMedia] = useState<MediaType[]>([]);
    const [uploadedCount, setUploadedCount] = useState(0);
    const [loading, setLoading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0);
    const dispatch = useDispatch()
    const { userData } = useSelector((state: any) => state.user)
    const TOTAL_PHOTOS = 3;
    const [filesPresign] = useFilesPresignMutation()
    const [uploadBulkMedia] = useUploadBulkMediaMutation()
    const { data:profileData, isError } = useGetProfileQuery();
    console.log(profileData?.data?.media);
    

    useEffect(()=> {
        if(profileData){
             if (profileData.data?.media) {
            const headshotCount = profileData.data.media.filter(
                (item: any) => item.type === 'HEADSHOT'
            )
            const fullBodyCount = profileData.data.media.filter(
                (item: any) => item.type === 'FULL_BODY'
            )
            const casualCount = profileData.data.media.filter(
                (item: any) => item.type === 'CASUAL'
            )
            console.log(casualCount);
            
            if (casualCount.length > 0) {
                setUploadedCount(3)
            } else if (fullBodyCount.length > 0) {
                setUploadedCount(2)
            }
            else if (headshotCount.length > 0) {
                setUploadedCount(1)
            }
        }
        }
    },[profileData])

    // useEffect(() => {
    //     getUserData()
    // }, [])

    // const getUserData = async () => {
    //     if (userData?.media) {
    //         const headshotCount = userData.media.filter(
    //             (item: any) => item.type === 'HEADSHOT'
    //         )
    //         const fullBodyCount = userData.media.filter(
    //             (item: any) => item.type === 'FULL_BODY'
    //         )
    //         const casualCount = userData.media.filter(
    //             (item: any) => item.type === 'CASUAL'
    //         )
    //         if (casualCount.length > 0) {
    //             setUploadedCount(3)
    //         } else if (fullBodyCount.length > 0) {
    //             setUploadedCount(2)
    //         }
    //         else if (headshotCount.length > 0) {
    //             setUploadedCount(1)
    //         }
    //     }
    // };

    const pickImageOrVideo = async () => {
        if (uploadedCount < 3) {
            // Pick photos
            const remaining = TOTAL_PHOTOS - selectedMedia.length;
            if (remaining <= 0) return;

            const result = await launchImageLibrary({
                mediaType: 'photo',
                selectionLimit: remaining,
            });

            if (result.didCancel) return;
            if (result.errorCode) return console.error('Error:', result.errorMessage);

            const newPhotos: MediaType[] = [];
            result.assets?.forEach(asset => {
                if (!asset.uri) return;
                if (asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
                    Alert.alert('File too large', 'Photo must be 10MB or less.');
                    return; // 10MB limit
                }
                newPhotos.push({
                    uri: asset.uri,
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/jpeg',
                    fileSize: asset.fileSize,
                });
            });

            setSelectedMedia(prev => [...prev, ...newPhotos]);
        } else {
            // Pick video
            const result = await launchImageLibrary({
                mediaType: 'video',
                selectionLimit: 1,
            });

            if (result.didCancel) return;
            if (result.errorCode) return console.error('Error:', result.errorMessage);

            const asset = result.assets?.[0];
            if (asset) {
                // Check video size (50MB)
                if (asset.fileSize && asset.fileSize > 50 * 1024 * 1024) {
                    Alert.alert('File too large', 'Video must be 50MB or less.');
                    return;
                }
                const media: MediaType = {
                    uri: asset.uri || '',
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/png',
                    fileSize: asset.fileSize,
                };

                setSelectedMedia([media]);
            }
        }
    };

    const takePhotoOrRecord = async () => {
        if (uploadedCount < 3) {
            if (selectedMedia.length === 3) return;
            const result = await launchCamera({ mediaType: 'photo', saveToPhotos: true });
            if (result.didCancel) return;
            if (result.errorCode) return console.error('Error:', result.errorMessage);

            const asset = result.assets?.[0];
            if (asset) {
                if (asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
                    Alert.alert('File too large', 'Photo must be 10MB or less.');
                    return;
                }
                const media: MediaType = {
                    uri: asset.uri || '',
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/jpeg',
                    fileSize: asset.fileSize,
                };

                setSelectedMedia(prev => [...prev, media]);
                console.log('Captured photo:', asset);
            }
        } else {
            const result = await launchCamera({ mediaType: 'video', saveToPhotos: true });
            if (result.didCancel) return;
            if (result.errorCode) return console.error('Error:', result.errorMessage);

            const asset = result.assets?.[0];
            if (asset) {
                if (asset.fileSize && asset.fileSize > 50 * 1024 * 1024) {
                    Alert.alert('File too large', 'Video must be 50MB or less.');
                    return;
                }
                const media: MediaType = {
                    uri: asset.uri || '',
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/jpeg',
                    fileSize: asset.fileSize,
                };

                setSelectedMedia([media]);
                console.log('Recorded video:', asset);
            }
        }
    };

    const removeMedia = (index: number) => {
        setSelectedMedia(prev => prev.filter((_, i) => i !== index));
    };

    const handleMediaUpload = async () => {
        if (uploadedCount < 3) {
            if (selectedMedia.length === 0) return;

            setLoading(true);
            const uploadedMedia: { url: string; type: string; fileType: string }[] = [];

            try {
                for (let i = 0; i < selectedMedia.length; i++) {
                    const media = selectedMedia[i];
                    const payload = {
                        fileName: media.fileName,
                        contentType: media.type,
                        size: media.fileSize,
                        acl: 'public-read',
                    };

                    const presignRes: any = await filesPresign(payload).unwrap();
                    const { uploadUrl, key } = presignRes.data;

                    await uploadToS3(uploadUrl, media, (percent) => {
                        setUploadProgress(Math.round(((i + percent / 100) / TOTAL_PHOTOS) * 100));
                    });

                    const sendType =
                        uploadedCount === 0
                            ? 'HEADSHOT'
                            : uploadedCount === 1
                                ? 'FULL_BODY'
                                : uploadedCount === 2
                                    ? 'CASUAL'
                                    : 'FULL_VIDEO';

                    uploadedMedia.push({
                        url: key,
                        type: sendType,
                        fileType: media.type.startsWith('video') ? 'VIDEO' : 'IMAGE',
                    });
                }

                await uploadBulkMedia({ media: uploadedMedia }).unwrap();
                // await dispatch(fetchUserProfile() as any);

                setUploadedCount((prev) => prev + 1);
                setSelectedMedia([]);
                setUploadProgress(0);
            } catch (err) {
                console.error('Upload failed:', err);
                Alert.alert('Upload failed', 'Something went wrong while uploading your media.');
            } finally {
                setLoading(false);
            }
        } else {
            if(selectedMedia?.length > 0){
            setLoading(true);
            const uploadedMedia: { url: string; type: string; fileType: string }[] = [];

            try {
                for (let i = 0; i < selectedMedia.length; i++) {
                    const media = selectedMedia[i];
                    const payload = {
                        fileName: media.fileName,
                        contentType: media.type,
                        size: media.fileSize,
                        acl: 'public-read',
                    };

                    const presignRes: any = await filesPresign(payload).unwrap();
                    const { uploadUrl, key } = presignRes.data;

                    await uploadToS3(uploadUrl, media, (percent) => {
                        // setUploadProgress(Math.round(((i + percent / 100) / TOTAL_PHOTOS) * 100));
                    });

                    const sendType ='FULL_VIDEO';

                    uploadedMedia.push({
                        url: key,
                        type: sendType,
                        fileType: 'VIDEO'
                    });
                }

                await uploadBulkMedia({ media: uploadedMedia }).unwrap();
                // await dispatch(fetchUserProfile() as any);

                setUploadedCount(0);
                setSelectedMedia([]);
                setUploadProgress(0);
            navigation.navigate(stackRoutes.SkillsScreen);
        }catch (err) {
                console.error('Upload failed:', err);
                Alert.alert('Upload failed', 'Something went wrong while uploading your media.');
            }
        }else{
            navigation.navigate(stackRoutes.SkillsScreen);
        }
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <Text style={styles.mainHeading}>
                        Upload Your Photos
                    </Text>
                    <Text style={styles.subHeading}>
                        Add professional photos to help brands discover you. High-quality images increase your chances by 5x.
                    </Text>
                    <InfoBanner
                        gradient={true}
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        headingFamily={Fonts.InriaSerif_Bold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        heading={'Photo Tips'}
                        description={'Use good lighting, clear backgrounds, and professional attire. Avoid filters and heavy editing.'}
                    />
                    <View style={styles.requiredPhotoContainer}>
                        <Text style={styles.requiredPhotoText}>
                            {uploadedCount === 3 ? 'Video Introduction' : 'Required Photos'}
                        </Text>
                        <Badge
                            bgColor={uploadedCount === 3 ? colors.white_1 : colors.lightBlue_2}
                            title={uploadedCount === 3 ? 'optional' : '3 Required'}
                            titleColor={uploadedCount === 3 ? colors.gray_4 : colors.purple}
                            titleFamily={Fonts.Inter_SemiBold}
                        />
                    </View>
                    <View style={styles.uploadPhotoContainer}>
                        <View style={styles.headerContainer}>
                            <View style={styles.headerIconContainer}>
                                <View style={[
                                    styles.headerIcon,
                                    uploadedCount === 1 && styles.headerIconFullBody,
                                    uploadedCount === 2 && styles.headerIconCasual,
                                    uploadedCount === 3 && styles.headerIconVideo,
                                    uploadedCount === 0 && styles.headerIconHeadshot
                                ]}>
                                    <Icons
                                        family={'FontAwesome6'}
                                        name={uploadedCount === 1 ? 'person' : uploadedCount === 2 ? 'shirt' : uploadedCount === 3 ? 'video' : 'user'}
                                        color={uploadedCount === 3 ? colors.white : colors.gray_1}
                                        size={18}
                                    />
                                </View>
                                <View style={styles.headerText}>
                                    <Text style={styles.headerTitleText}>
                                        {uploadedCount === 1 ? 'Full Body' : uploadedCount === 2 ? "Casual Photo" : uploadedCount === 3 ? "Short Video" : "Headshot"}
                                    </Text>
                                    <Text style={styles.headerDescText}>
                                        {uploadedCount === 1 ? "Head to toe visible" : uploadedCount === 2 ? "Natural, everyday look" : uploadedCount === 3 ? "30-60 seconds max" : "Face clearly visible"}
                                    </Text>
                                </View>
                            </View>
                            {uploadedCount < 3 &&
                                <View style={styles.astericContainer}>
                                    <Icons
                                        family={'FontAwesome6'}
                                        name={'asterisk'}
                                        color={colors.white}
                                        size={10}
                                    />
                                </View>
                            }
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
                                containerMarginBottom={correctSize(16)}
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
                            <Text style={styles.uploadMainText}>
                                {uploadedCount === 3 ? "Upload or record video" : "Tap to upload"}
                            </Text>
                            <Text style={styles.uploadSubText}>
                                {uploadedCount === 3 ? "MP4, MOV up to 50MB" : "JPG, PNG up to 10MB"}
                            </Text>
                            <View style={styles.selectedMediaContainer}>
                                {selectedMedia.map((media, index) => (
                                    <View key={index} style={styles.mediaInfo}>
                                        <Image
                                            source={{ uri: media.uri }}
                                            style={styles.mediaImage}
                                            resizeMode="cover"
                                        />
                                        <View style={styles.mediaTextContainer}>
                                            <Text style={styles.mediaFileName}>
                                                {media.fileName || 'Unnamed'}
                                            </Text>
                                        </View>
                                        <TouchableOpacity onPress={() => removeMedia(index)} style={styles.removeIconContainer}>
                                            <Icons family="FontAwesome" name="close" size={16} color={colors.red} />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                            <View style={styles.uploadBtnContainer}>
                                <CustomButton
                                    title={'Browse'}
                                    fontSize={14}
                                    fontFamily={Fonts.Inter_SemiBold}
                                    backgroundColor={uploadedCount === 3 ? colors.white : colors.primary}
                                    borderRadius={12}
                                    borderWidth={uploadedCount === 3 ? 2 : undefined}
                                    borderColor={uploadedCount === 3 ? colors.darkgray : ""}
                                    textTransform={'none'}
                                    width={'48%'}
                                    leftIcon={true}
                                    iconName={'folder-open'}
                                    iconColor={colors.black}
                                    iconFamily={"FontAwesome6"}
                                    iconSize={16}
                                    onPress={() => pickImageOrVideo()}
                                />
                                <CustomButton
                                    title={uploadedCount === 3 ? 'Record' : 'Camera'}
                                    fontSize={14}
                                    fontFamily={Fonts.Inter_SemiBold}
                                    backgroundColor={uploadedCount === 3 ? colors.primary : colors.white}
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
                                    onPress={() => takePhotoOrRecord()}
                                />
                            </View>
                        </View>
                    </View>
                    <View style={styles.guidelinesContainer}>
                        <View style={styles.guideLineHeader}>
                            <View style={styles.guidelineIconContainer}>
                                <Icons
                                    family={'FontAwesome6'}
                                    name={'circle-check'}
                                    color={colors.green}
                                    size={18}
                                />
                            </View>
                            <Text style={styles.guidelinesHeaderText}>
                                Photo Guidelines
                            </Text>
                        </View>
                        {guidelines.map(item => (
                            <View style={styles.guideLines} key={item?.id}>
                                <Icons
                                    family={'Ionicons'}
                                    name={item.iconName}
                                    color={item?.iconName === 'checkmark' ? colors.green : colors.red}
                                    size={16}
                                />
                                <Text style={styles.guidelineText}>
                                    {item.guide}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
                <View style={btmContainer.bottomContainer}>
                    <View style={styles.progress}>
                        <View style={styles.progressContainer}>
                            <Text style={styles.progressText}>
                                Upload Progress
                            </Text>
                            <Text style={styles.progressText}>
                                {uploadedCount}/{TOTAL_PHOTOS}
                            </Text>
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
                        onPress={() => handleMediaUpload()}
                        loading={loading}
                        disabled={(selectedMedia?.length < 1 && uploadedCount < 3) || loading}
                        addOpacity={(selectedMedia?.length < 1 && uploadedCount < 3) || loading}
                    />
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
        marginBottom: correctSize(32)
    },
    bottomContainer: {
        backgroundColor: colors.lightBlue_1
    },
    requiredPhotoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: correctSize(32),
        marginBottom: correctSize(24)
    },
    requiredPhotoText: {
        fontSize: 18,
        fontFamily: Fonts.InriaSerif_Bold,
        color: colors.darkgray_1,
        alignSelf: 'center'
    },
    uploadPhotoContainer: {
        padding: correctSize(22),
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.gray
    },
    headerContainer: {
        marginBottom: correctSize(16),
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerIconContainer: {
        flexDirection: 'row'
    },
    headerIcon: {
        paddingHorizontal: correctSize(12),
        paddingVertical: correctSize(12),
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center'
    },
    headerIconFullBody: {
        backgroundColor: colors.lightBlue_4
    },
    headerIconCasual: {
        backgroundColor: colors.gray
    },
    headerIconVideo: {
        backgroundColor: colors.gray_1
    },
    headerIconHeadshot: {
        backgroundColor: colors.lightBlue_2
    },
    headerText: {
        marginStart: correctSize(12)
    },
    headerTitleText: {
        fontSize: 14,
        fontFamily: Fonts.InriaSerif_Bold,
        color: colors.darkgray_1
    },
    headerDescText: {
        fontSize: 12,
        fontFamily: Fonts.Inter_Regular,
        color: colors.gray_4
    },
    astericContainer: {
        height: 24,
        width: 24,
        backgroundColor: colors.red,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center'
    },
    uploadContainer: {
        backgroundColor: colors.lightBlue_5,
        borderWidth: 2,
        borderStyle: 'dotted',
        borderColor: colors.gray_5,
        borderRadius: 12,
        padding: correctSize(26),
    },
    uploadIconContainer: {
        height: 56,
        width: 56,
        backgroundColor: colors.white,
        borderWidth: 2,
        borderRadius: 50,
        borderColor: colors.gray,
        marginBottom: correctSize(13),
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center'
    },
    uploadMainText: {
        fontSize: 14,
        fontFamily: Fonts.InriaSerif_Bold,
        color: colors.darkgray_1,
        alignSelf: 'center',
        marginBottom: correctSize(3)
    },
    uploadSubText: {
        fontSize: 12,
        fontFamily: Fonts.Inter_Regular,
        color: colors.gray_4,
        alignSelf: 'center',
        marginBottom: correctSize(16)
    },
    selectedMediaContainer: {
        marginVertical: correctSize(10)
    },
    mediaInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: colors.gray,
        padding: correctSize(8),
        borderRadius: 8,
        marginBottom: correctSize(10),
    },
    mediaImage: {
        height: 40,
        width: 40,
        borderRadius: 8
    },
    mediaTextContainer: {
        flex: 1,
        paddingHorizontal: correctSize(10),
        justifyContent: 'center'
    },
    mediaFileName: {
        fontSize: 14,
        fontFamily: Fonts.Inter_Regular,
        color: colors.darkgray_1
    },
    removeIconContainer: {
        width: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    uploadBtnContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    guidelinesContainer: {
        padding: correctSize(22),
        borderRadius: 16,
        borderWidth: 2,
        borderColor: colors.gray,
        marginVertical: correctSize(24)
    },
    guideLineHeader: {
        marginBottom: correctSize(16),
        flexDirection: 'row',
        alignItems: 'center',
    },
    guidelineIconContainer: {
        height: 40,
        width: 40,
        borderRadius: 50,
        backgroundColor: colors.green_1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    guidelinesHeaderText: {
        fontSize: 14,
        fontFamily: Fonts.Inter_SemiBold,
        color: colors.darkgray,
        marginLeft: correctSize(12),
        alignSelf: 'center'
    },
    guideLines: {
        flexDirection: 'row',
        marginTop: correctSize(12),
        alignItems: 'center',
    },
    guidelineText: {
        fontSize: 14,
        fontFamily: Fonts.Inter_Regular,
        color: colors.darkgray,
        marginLeft: correctSize(12)
    },
    progress: {
        marginBottom: correctSize(12)
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4
    },
    progressText: {
        fontSize: 12,
        fontFamily: Fonts.Inter_SemiBold,
        color: colors.darkgray,
        alignSelf: 'center',
        lineHeight: 16
    },
    progressBarBackground: {
        height: 6,
        width: '100%',
        backgroundColor: colors.gray,
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: colors.green,
        borderRadius: 10,
    }
})

    // const handleMediaUpload = async () => {
    //     if (uploadedCount < 3) {
    //         if (selectedMedia.length === 0) return;
    //         setLoading(true);
    //         const uploadedMedia: { url: string; type: string; fileType: string }[] = [];

    //         for (let i = 0; i < selectedMedia.length; i++) {
    //             const media = selectedMedia[i];
    //             const payload = {
    //                 fileName: media.fileName,
    //                 contentType: media.type,
    //                 size: media.fileSize,
    //                 acl: 'public-read',
    //             };

    //             await new Promise<void>((resolve, reject) => {
    //                 filesPresign({
    //                     payload,
    //                     resolve: async (res: any) => {
    //                         const { uploadUrl, key } = res.data;
    //                         await uploadToS3(uploadUrl, media, percent => {
    //                             // setUploadProgress(Math.round(((i + percent / 100) / TOTAL_PHOTOS) * 100));
    //                         });
    //                         const sendType =
    //                             uploadedCount === 0 ? "HEADSHOT" :
    //                                 uploadedCount === 1 ? "FULL_BODY" :
    //                                     uploadedCount === 2 ? "CASUAL" : "FULL_VIDEO";

    //                         uploadedMedia.push({
    //                             url: key,
    //                             type: sendType,
    //                             fileType: media.type.startsWith('video') ? 'VIDEO' : 'IMAGE',
    //                         });
    //                         resolve();
    //                     },
    //                     reject: (err: any) => {
    //                         console.log('Upload error:', err);
    //                         reject(err);
    //                     },
    //                 });
    //             });

    //         }

    //         await uploadMediaToServer(uploadedMedia);
    //         setUploadedCount(prev => prev + 1);
    //         await dispatch(fetchUserProfile() as any);
    //         setLoading(false);
    //         setSelectedMedia([])
    //         setUploadProgress(0)
    //     } else {
    //         navigation.navigate(stackRoutes.SkillsScreen);
    //     }
    // };

    //  const uploadMediaToServer = async (mediaArray: { url: string; type: string; fileType: string }[]) => {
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