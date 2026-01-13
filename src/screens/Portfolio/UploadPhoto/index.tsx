import { Alert, ScrollView, TouchableOpacity, View } from 'react-native'
import { Image } from 'react-native'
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
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { guidelines } from '../../../utils/array'
import { filesPresign, uploadBulkMedia } from '../../../api/ReadSection'
import { uploadToS3 } from '../../../utils/uploadToS3'
import { fetchUserProfile } from '../../../redux/reducers/userSlice'
import { useDispatch, useSelector } from 'react-redux'
type MediaType = {
    uri: string;
    fileName: string;
    type: string;
    fileSize?: number;
};

export default function UploadPhoto({ navigation }: any) {
    // const [selectedMedia, setSelectedMedia] = useState<MediaType | null>(null);
    const [selectedMedia, setSelectedMedia] = useState<MediaType[]>([]);
    const [uploadedCount, setUploadedCount] = useState(0);
    const [loading, setLoading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0);
    const dispatch = useDispatch()
    const { userData } = useSelector((state: any) => state.user)
    const TOTAL_PHOTOS = 3;

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        if (userData?.media) {
            const headshotCount = userData.media.filter(
                (item: any) => item.type === 'HEADSHOT'
            )
             const fullBodyCount = userData.media.filter(
                (item: any) => item.type === 'FULL_BODY'
            )
            const casualCount = userData.media.filter(
                (item: any) => item.type === 'CASUAL'
            )
            if(casualCount.length > 0){
                setUploadedCount(3)
            } else if(fullBodyCount.length > 0){
                setUploadedCount(2)
            }
             else if (headshotCount.length > 0) {
                setUploadedCount(1)
            }
        }
    };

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
                    uri: asset.uri || '',           // fallback to empty string if undefined
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/png', // default type
                    fileSize: asset.fileSize,
                };

                setSelectedMedia([media]);
            }
        }
    };

    const takePhotoOrRecord = async () => {
        if (uploadedCount < 3) {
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
                    uri: asset.uri || '',           // fallback to empty string if undefined
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/jpeg', // default type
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
                    uri: asset.uri || '',           // fallback to empty string if undefined
                    fileName: asset.fileName || 'Unnamed',
                    type: asset.type || 'image/jpeg', // default type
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

    console.log('selecyted Media', selectedMedia)
    // Upload media sequentially
    const handleMediaUpload = async () => {
        if (uploadedCount < 3) {
            if (selectedMedia.length === 0) return;
            setLoading(true);
            const uploadedMedia: { url: string; type: string; fileType: string }[] = [];

            for (let i = 0; i < selectedMedia.length; i++) {
                const media = selectedMedia[i];
                const payload = {
                    fileName: media.fileName,
                    contentType: media.type,
                    size: media.fileSize,
                    acl: 'public-read',
                };

                await new Promise<void>((resolve, reject) => {
                    filesPresign({
                        payload,
                        resolve: async (res: any) => {
                            const { uploadUrl, key } = res.data;
                            await uploadToS3(uploadUrl, media, percent => {
                                // setUploadProgress(Math.round(((i + percent / 100) / TOTAL_PHOTOS) * 100));
                            });
                            const sendType =
                                uploadedCount === 0 ? "HEADSHOT" :
                                    uploadedCount === 1 ? "FULL_BODY" :
                                        uploadedCount === 2 ? "CASUAL" : "FULL_VIDEO";

                            uploadedMedia.push({
                                url: key, // use S3 key
                                type: sendType,
                                fileType: media.type.startsWith('video') ? 'VIDEO' : 'IMAGE',
                            });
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
            setUploadedCount(prev => prev + 1);
            await dispatch(fetchUserProfile() as any);
            setLoading(false);
            setSelectedMedia([])
            setUploadProgress(0)
        } else {
            navigation.navigate(stackRoutes.SkillsScreen);
        }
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

    // const uploadMediaToServer = () => {
    //     const sendType = uploadedCount === 0 ? "HEADSHOT" : uploadedCount === 1 ? "FULL_BODY" : uploadedCount === 2 ? "CASUAL" : "FULL_VIDEO"
    //     const payload = {
    //         media: selectedMedia.map(m => ({
    //             url: m.fileName, // Replace with actual uploaded URL
    //             type: sendType, // Or FULL_BODY | CASUAL | FULL_VIDEO
    //             fileType: m.type.startsWith('video') ? 'VIDEO' : 'IMAGE',
    //         })),
    //     };
    //     uploadBulkMedia({
    //         payload,
    //         resolve: async (res: any) => {

    //         },
    //         reject: (err: any) => {
    //             console.log('error=======>>>>>', err);
    //             setLoading(false);
    //         },
    //     });
    // };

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
                        headingFamily={Fonts.InriaSerif_Bold}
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
                            bgColor={uploadedCount === 3 ? colors.white_1 : colors.lightBlue_2}
                            title={uploadedCount === 3 ? 'optional' : '3 Required'}
                            titleColor={uploadedCount === 3 ? colors.gray_4 : colors.purple}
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
                                label={uploadedCount === 3 ? "Upload or record video" : "Drag & drop or tap to upload"}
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
                            <View style={styles.selectedMediaContainer}>
                                {selectedMedia.map((media, index) => (
                                    <View key={index} style={styles.mediaInfo}>
                                        <Image
                                            source={{ uri: media.uri }}
                                            style={{ height: 40, width: 40, borderRadius: 8 }}
                                            resizeMode="cover"
                                        />
                                        <View style={{ flex: 1, paddingHorizontal: 10, justifyContent: 'center' }}>
                                            <CustomText
                                                label={media.fileName || 'Unnamed'}
                                                fontSize={14}
                                                fontFamily={Fonts.Inter_Regular}
                                                color={colors.darkgray_1}
                                            />
                                        </View>
                                        <TouchableOpacity onPress={() => removeMedia(index)} style={styles.iconContainer}>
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
                                    borderWidth={uploadedCount === 3 && 2}
                                    borderColor={uploadedCount === 3 && colors.darkgray}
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
                            {/* <CustomText label={`Uploading: ${uploadProgress}%`} /> */}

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
                            <View style={styles.guideLines} key={item?.id}>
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
                        onPress={() => handleMediaUpload()}
                        disabled={(selectedMedia?.length < 1 && uploadedCount < 3) || loading}
                        addOpacity={(selectedMedia?.length < 1 && uploadedCount < 3) || loading}
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}