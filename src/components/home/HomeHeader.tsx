import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, TextInput, Platform, Text } from 'react-native';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import Icons from '../vectorIcons/Icons';
import { images } from '../../assets/images';
import { correctSize, isIOS } from '../../utils';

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

                    <TouchableOpacity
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
                    </TouchableOpacity>
                </View>
            </View>

            {/* Greeting Section */}
            <View style={styles.greetingContainer}>
                <Text style={styles.greetingText}>{`Hey, ${userName}! 👋`}</Text>
                <Text style={styles.subGreetingText}>Find your next opportunity</Text>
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
        paddingTop: isIOS ? correctSize(10) : correctSize(20),
        paddingBottom: correctSize(20),
        paddingHorizontal: correctSize(24),
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: correctSize(24),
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
        backgroundColor: colors.lightBlue_5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badge: {
        position: 'absolute',
        top: 5,
        right: 5,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.red,
        borderWidth: 1.5,
        borderColor: colors.white,
    },
    profileButton: {
        shadowColor: colors.black,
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
        marginBottom: correctSize(24),
    },
    greetingText: {
        fontFamily: Fonts.InriaSerif_Bold,
        fontSize: 28,
        color: colors.black,
        marginBottom: correctSize(8)
    },
    subGreetingText: {
        fontFamily: Fonts.Inter_Regular,
        fontSize: 16,
        color: colors.gray_1
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.lightBlue_5 ,
        borderRadius: 12,
        paddingHorizontal: correctSize(16),
        height: 56,
    },
    searchIcon: {
        marginRight: correctSize(12),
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
        backgroundColor: colors.darkgray_1,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: correctSize(8),
    },
});

export default HomeHeader;