import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { AnimatedWrapper } from '../Animation';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import Icons from '../vectorIcons/Icons';
import { font } from '../../utils/font';

interface ProfileOptionProps {
    title: string;
    subtitle?: string;
    iconFamily?: string;
    iconName: string;
    iconColor?: string;
    iconBackgroundColor?: string;
    backgroundColor?: string;
    onPress?: () => void;
    showChevron?: boolean;
    titleColor?: string;
    danger?: boolean; // For Logout styling
    index?: number;
    delay?: number;
}

const ProfileOption = ({
    title,
    subtitle,
    iconFamily = 'Ionicons',
    iconName,
    iconColor = colors.black,
    iconBackgroundColor = colors.gray_5,
    backgroundColor = colors.white,
    onPress,
    showChevron = true,
    titleColor = colors.black,
    danger = false,
    index = 0,
    delay = 100,
}: ProfileOptionProps) => {

    const dynamicTitleColor = danger ? colors.red : titleColor;
    const dynamicIconColor = danger ? colors.red : iconColor;
    const dynamicIconBg = danger ? '#FEE2E2' : iconBackgroundColor; // Light red for danger


    return (
        <AnimatedWrapper
            delay={index * delay}
            duration={500}
            style={{ width: '100%' }}
        >
            <TouchableOpacity
                style={[styles.container, { backgroundColor }]}
                onPress={onPress}
                activeOpacity={0.7}
            >
                <View style={styles.leftSection}>
                    <View style={[styles.iconContainer, { backgroundColor: dynamicIconBg }]}>
                        <Icons family={iconFamily} name={iconName} size={20} color={dynamicIconColor} />
                    </View>
                    <View style={styles.textContainer}>
                        <Text style={[styles.title, { color: dynamicTitleColor }]}>{title}</Text>
                        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                    </View>
                </View>

                {showChevron && (
                    <Icons family="Feather" name="chevron-right" size={20} color={danger ? colors.red : colors.gray_3} />
                )}
            </TouchableOpacity>
        </AnimatedWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: correctSize(16),
        borderRadius: correctSize(16),
        marginBottom: correctSize(12),
        // Add default shadow/elevation just in case, parent can override
        backgroundColor: colors.white,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: correctSize(12),
    },
    iconContainer: {
        width: correctSize(44), // Slightly smaller than nav button
        height: correctSize(44),
        borderRadius: correctSize(12), // Squircle
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        gap: 2,
    },
    title: {
        ...font(16, 600, 'InriaSerif'),
    },
    subtitle: {
        ...font(13, 400, 'Inter'),
        color: colors.gray_1,
    },
});

export default ProfileOption;
