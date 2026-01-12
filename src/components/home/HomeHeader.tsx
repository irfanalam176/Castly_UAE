import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, TextInput, Platform } from 'react-native';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import CustomText from '../text/CustomText';
import Icons from '../vectorIcons/Icons';
import { images } from '../../assets/images';
import { isIOS } from '../../utils';

interface HomeHeaderProps {
    userName: string;
    userImage?: string | null;
    notificationCount?: number;
    onSearch?: (text: string) => void;
    onFilterPress?: () => void;
    onProfilePress?: () => void;
    onNotificationPress?: () => void;
}

const HomeHeader = ({
    userName,
    userImage,
    notificationCount = 0,
    onSearch,
    onFilterPress,
    onProfilePress,
    onNotificationPress,
}: HomeHeaderProps) => {
    return (
        <View style={styles.container}>
            {/* Top Bar: Logo & Actions */}
            <View style={styles.topBar}>
                <Image source={images.logo} style={styles.logo} resizeMode="contain" />

                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        style={styles.notificationButton}
                        onPress={onNotificationPress}
                        activeOpacity={0.7}
                    >
                        <Icons family="Ionicons" name="notifications-outline" size={24} color={colors.black} />
                        {notificationCount > 0 && (
                            <View style={styles.badge}>
                                {/* <View style={styles.badgeDot} /> */}
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* <TouchableOpacity
                        onPress={onProfilePress}
                        activeOpacity={0.7}
                        style={styles.profileButton}
                    >
                        {userImage ? (
                            <Image source={{ uri: userImage }} style={styles.profileImage} />
                        ) : (
                            <View style={[styles.profileImage, { backgroundColor: colors.gray_2, alignItems: 'center', justifyContent: 'center' }]}>
                                <Icons family="FontAwesome6" name="user" size={16} color={colors.white} />
                            </View>
                        )}
                    </TouchableOpacity> */}
                </View>
            </View>

            {/* Greeting Section */}
            <View style={styles.greetingContainer}>
                <CustomText
                    label={`Hey, ${userName}! 👋`}
                    fontFamily={Fonts.InriaSerif_Bold}
                    fontSize={28}
                    color={colors.black}
                    marginBottom={8}
                />
                <CustomText
                    label="Find your next opportunity"
                    fontFamily={Fonts.Inter_Regular}
                    fontSize={16}
                    color={colors.gray_1}
                />
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Icons family="Ionicons" name="search" size={20} color={colors.gray_3} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search jobs, brands, or roles..."
                    placeholderTextColor={colors.gray_3}
                    onChangeText={onSearch}
                />
                <TouchableOpacity
                    style={styles.filterButton}
                    onPress={onFilterPress}
                    activeOpacity={0.8}
                >
                    <Icons family="Ionicons" name="options-outline" size={20} color={colors.white} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: isIOS ? 10 : 20,
        paddingBottom: 20,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    logo: {
        width: 120,
        height: 40,
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    notificationButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.lightBlue_5 || '#F5F7FA', // Fallback if lightBlue_5 isn't exact
        justifyContent: 'center',
        alignItems: 'center',
    },
    badge: {
        position: 'absolute',
        top: 8,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.red,
        borderWidth: 1.5,
        borderColor: colors.white,
    },
    profileButton: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    profileImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: colors.white, // Or a light ring color
    },
    greetingContainer: {
        marginBottom: 24,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.lightBlue_5 || '#F5F7FA',
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 56,
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontFamily: Fonts.Inter_Regular,
        fontSize: 14,
        color: colors.black,
        height: '100%',
    },
    filterButton: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: colors.darkgray_1 || '#333', // Dark background
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
});

export default HomeHeader;
