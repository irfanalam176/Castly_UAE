import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { colors } from '../../utils/colors';
import { font } from '../../utils/font';
import Avatar from './Avatar';
import Icons from '../vectorIcons/Icons';
import { correctSize } from '../../utils';

interface UserInfoCardProps {
    name: string;
    role?: string;
    rating?: number;
    reviews?: number;
    image?: string | null;
    onEditPress?: () => void;
}

const UserInfoCard = ({
    name,
    role = 'Talent',
    rating = 0,
    reviews = 0,
    image,
    onEditPress,
}: UserInfoCardProps) => {
    return (
        <View style={styles.container}>
            {/* Avatar Section */}
            <View style={styles.avatarContainer}>
                <Avatar uri={image} name={name} size={90} />

                {/* Edit Button Overlay */}
                <TouchableOpacity
                    style={styles.editButton}
                    onPress={onEditPress}
                    activeOpacity={0.8}
                >
                    <Icons family="Ionicons" name="camera" size={18} color={colors.black} />
                </TouchableOpacity>
            </View>

            {/* Info Section */}
            <View style={styles.infoContainer}>
                <Text style={styles.name} numberOfLines={1}>{name}</Text>
                <Text style={styles.role} numberOfLines={1}>{role}</Text>

                <View style={styles.ratingRow}>
                    <Icons family="FontAwesome" name="star" size={16} color={colors.yellow} />
                    <Text style={styles.rating}>{rating.toFixed(1)}</Text>
                    <View style={styles.dot} />
                    <Text style={styles.reviews}>{reviews} reviews</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: correctSize(20),
        backgroundColor: colors.white,
        borderRadius: correctSize(12),
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.21,
        shadowRadius: 2.84,
        elevation: 5,
        // Add shadow/elevation if needed, image 1 seems flat or very subtle shadow on the card itself? 
        // Actually Image 1 implies it might be just part of the screen or a card. I'll make it clean row.
    },
    avatarContainer: {
        position: 'relative',
        marginRight: correctSize(16),
    },
    editButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: correctSize(32),
        height: correctSize(32),
        borderRadius: correctSize(16),
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.white,
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        ...font(22, 700, 'InriaSerif'),
        color: colors.black,
        marginBottom: correctSize(4),
    },
    role: {
        ...font(16, 500, 'Inter'),
        color: colors.gray_1, // Using gray_1 for role based on image look (lighter than name)
        marginBottom: correctSize(8),
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        ...font(16, 700, 'Inter'),
        color: colors.black,
        marginLeft: correctSize(6),
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.gray_2,
        marginHorizontal: correctSize(8),
    },
    reviews: {
        ...font(14, 400, 'Inter'),
        color: colors.gray_1,
    },
});

export default UserInfoCard;
