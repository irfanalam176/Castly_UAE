import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { AnimatedWrapper } from '../Animation';
import { colors } from '../../utils/colors';
import { font } from '../../utils/font';
import { correctSize } from '../../utils';
import Icons from '../vectorIcons/Icons';
import { ProfileSkill } from '../../redux/reducers/profileSlice';

interface SkillsCardProps {
    skills?: ProfileSkill[];
    onEditPress?: () => void;
}

const SkillsCard = ({ skills = [], onEditPress }: SkillsCardProps) => {
    return (
        <AnimatedWrapper style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.titleSection}>
                    <View style={styles.iconContainer}>
                        <Icons family="MaterialCommunityIcons" name="star" size={26} color={colors.red_1} />
                    </View>
                    <View>
                        <Text style={styles.title}>Skills & Talents</Text>
                        <Text style={styles.subtitle}>{skills.length} skills added</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={onEditPress} activeOpacity={0.7}>
                    <Text style={styles.editButton}>Edit</Text>
                </TouchableOpacity>
            </View>

            {/* Skills List */}
            <View style={styles.skillsContainer}>
                {skills.map((item) => (
                    <View key={item.id} style={styles.skillTag}>
                        <Text style={styles.skillText}>{item.skill}</Text>

                    </View>
                ))}
            </View>
        </AnimatedWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        borderRadius: correctSize(12),
        padding: correctSize(16),
        marginBottom: correctSize(16),
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: correctSize(16),
    },
    titleSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: correctSize(12),
    },
    iconContainer: {
        width: correctSize(40),
        height: correctSize(40),
        borderRadius: correctSize(12),
        backgroundColor: '#FFEBF3', // Light pink background from image
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        // ...font(18, 800),
        fontFamily: 'InriaSerif-Bold',
        fontSize: correctSize(18),
        color: colors.black,
    },
    subtitle: {
        // ...font(12, 400, 'Inter'),
        fontFamily: 'Inter-Regular',
        fontSize: correctSize(12),
        color: colors.gray_1,
    },
    editButton: {
        // ...font(14, 600, 'Inter'),
        fontFamily: 'Inter-Bold',
        fontSize: correctSize(14),
        color: colors.black,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: correctSize(8),
    },
    skillTag: {
        paddingHorizontal: correctSize(16),
        paddingVertical: correctSize(10),
        backgroundColor: colors.lightBlue_2, // Or matching light blue/purple from image
        borderRadius: correctSize(20),
    },
    skillText: {
        // ...font(14, 500, 'Inter'),
        fontFamily: 'Inter-Medium',
        fontSize: correctSize(14),
        color: colors.purple,
    },
});

export default SkillsCard;
