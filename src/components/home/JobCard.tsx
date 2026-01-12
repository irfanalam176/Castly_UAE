import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native';
import { MotiView } from 'moti';
import CustomText from '../text/CustomText';
import Icons from '../vectorIcons/Icons';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { AnimatedWrapper } from '../Animation';
import CustomButton from '../button/CustomButton';
import { font } from '../../utils/font';
import { correctSize } from '../../utils';

export interface Job {
    id: string | number;
    title: string;
    company: string;
    logo?: string; // URL or null
    logoInitial?: string;
    logoColor?: string;
    rating: number;
    reviews: number;
    matchScore?: number;
    isVerified?: boolean;
    tag?: 'Urgent' | 'Premium';
    location: string;
    date: string;
    price: string;
    priceUnit: string;
}

interface JobCardProps {
    item: Job;
    index?: number;
    onPress?: () => void;
    onApply?: () => void;
    onShare?: () => void;
    onBookmark?: () => void;
}

const JobCard = ({ item, index = 0, onPress, onApply, onShare, onBookmark }: JobCardProps) => {
    return (
        <AnimatedWrapper
            style={styles.container}
        >
            <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
                {/* Header: Logo, Title, Bookmark */}
                <View style={styles.header}>
                    <View style={[styles.logoContainer, { backgroundColor: item.logoColor || colors.darkgray_1 }]}>
                        {item.logo ? (
                            <Image source={{ uri: item.logo }} style={styles.logo} />
                        ) : (
                            <Text style={styles.logoInitial}>{item.logoInitial}</Text>
                        )}
                    </View>

                    <View style={styles.titleContainer}>
                        <CustomText
                            label={item.title}
                            fontFamily={Fonts.InriaSerif_Bold}
                            fontSize={18}
                            color={colors.black}
                            numberOfLines={1}
                        />
                        <CustomText
                            label={item.company}
                            fontFamily={Fonts.Inter_Regular}
                            fontSize={14}
                            color={colors.gray_1}
                            marginTop={5}
                        />
                        <View style={styles.ratingRow}>
                            <Icons family="FontAwesome" name="star" size={12} color={colors.yellow} />
                            <CustomText
                                label={` ${item.rating}`}
                                fontFamily={Fonts.Inter_Bold}
                                fontSize={12}
                                color={colors.black}
                            />
                            <CustomText
                                label={` (${item.reviews} reviews)`}
                                fontFamily={Fonts.Inter_Regular}
                                fontSize={12}
                                color={colors.gray_3}
                            />
                        </View>
                    </View>

                    <TouchableOpacity onPress={onBookmark} style={styles.bookmarkButton}>
                        <Icons family="Ionicons" name="bookmark-outline" size={24} color={colors.gray_1} />
                    </TouchableOpacity>
                </View>

                {/* Tags Row */}
                <View style={styles.tagsRow}>
                    {item.matchScore && (
                        <View style={[styles.tag, { backgroundColor: '#E0E7FF' }]}>
                            <CustomText
                                label={`${item.matchScore}% Match`}
                                fontFamily={Fonts.Inter_SemiBold}
                                fontSize={12}
                                color={'#4F46E5'}
                            />
                        </View>
                    )}
                    {item.isVerified && (
                        <View style={[styles.tag, { backgroundColor: '#DCFCE7' }]}>
                            <Icons family="MaterialIcons" name="verified" size={14} color={'#16A34A'} />
                            <CustomText
                                label=" Verified"
                                fontFamily={Fonts.Inter_SemiBold}
                                fontSize={12}
                                color={'#16A34A'}
                            />
                        </View>
                    )}
                    {item.tag && (
                        <View style={[styles.tag, { backgroundColor: item.tag === 'Premium' ? '#E0F2FE' : '#FFEDD5' }]}>
                            <Icons
                                family={item.tag === 'Premium' ? "MaterialCommunityIcons" : "MaterialIcons"}
                                name={item.tag === 'Premium' ? "trophy" : "access-time"}
                                size={14}
                                color={item.tag === 'Premium' ? '#0284C7' : '#C2410C'}
                            />
                            <CustomText
                                label={` ${item.tag}`}
                                fontFamily={Fonts.Inter_SemiBold}
                                fontSize={12}
                                color={item.tag === 'Premium' ? '#0284C7' : '#C2410C'}
                            />
                        </View>
                    )}
                </View>

                {/* Info Rows */}
                <View style={styles.infoContainer}>
                    <View style={styles.infoRow}>
                        <Icons family="Ionicons" name="location-sharp" size={16} color={colors.gray_1} />
                        <CustomText
                            label={`  ${item.location}`}
                            fontFamily={Fonts.Inter_Regular}
                            fontSize={14}
                            color={colors.gray_1}
                        />
                    </View>
                    <View style={styles.infoRow}>
                        <Icons family="MaterialCommunityIcons" name="calendar-month" size={16} color={colors.gray_1} />
                        <CustomText
                            label={`  ${item.date}`}
                            fontFamily={Fonts.Inter_Regular}
                            fontSize={14}
                            color={colors.gray_1}
                        />
                    </View>
                    <View style={styles.infoRow}>
                        <Icons family="FontAwesome6" name="coins" size={14} color={colors.gray_1} />
                        <CustomText
                            label={`  ${item.price}`}
                            fontFamily={Fonts.Inter_Bold}
                            fontSize={16}
                            color={colors.black}
                        >
                            <CustomText
                                label={`${item.priceUnit}`}
                                fontFamily={Fonts.Inter_Regular}
                                fontSize={14}
                                color={colors.gray_1}
                            />
                        </CustomText>
                    </View>
                </View>

                {/* Footer Buttons */}
                <View style={styles.footer}>
                    <CustomButton
                        title="Apply Now"
                        onPress={onApply}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        fontFamily={Fonts.Inter_Bold}
                        fontSize={16}
                        width={'85%'}
                    />

                    <TouchableOpacity style={styles.shareButton} onPress={onShare}>
                        <Icons family="Ionicons" name="share-social-outline" size={20} color={colors.black} />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </AnimatedWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        borderRadius: 26,
        padding: correctSize(16),
        marginBottom: correctSize(16),
        borderColor: colors.gray_2,
        shadowColor: colors.darkBrown,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    logoContainer: {
        width: correctSize(48),
        height: correctSize(48),
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    logo: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        resizeMode: 'cover',
    },
    titleContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    bookmarkButton: {
        padding: 4,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    infoContainer: {
        gap: correctSize(12),
        marginBottom: 20,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: correctSize(12),
    },
    applyButton: {
        flex: 1,
        height: correctSize(44),
        backgroundColor: colors.yellow || '#FDE047', // Fallback yellow
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    shareButton: {
        width: correctSize(44),
        height: correctSize(44),
        borderRadius: 12,
        backgroundColor: colors.gray_5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoInitial: {
        ...font(18, 700),
        color: colors.white,
        textAlign: 'center',
    },
});

export default JobCard;
