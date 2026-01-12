import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MotiView } from 'moti';
import CustomText from '../text/CustomText';
import Icons from '../vectorIcons/Icons';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { font } from '../../utils/font';

interface ActionBoxProps {
    label: string;
    icon: React.ReactNode;
    iconColor: string;
    backgroundColor: string;
    onPress?: () => void;
    badge?: number | string;
    index?: number;
    delay?: number;
}

const ActionBox = ({
    label,
    icon,
    iconColor,
    backgroundColor,
    onPress,
    badge,
    index = 0,
    delay = 100,
}: ActionBoxProps) => {
    return (
        <MotiView
            from={{ opacity: 0, translateY: 20, scale: 0.9 }}
            animate={{ opacity: 1, translateY: 0, scale: 1 }}
            transition={{
                type: 'timing',
                duration: 450,
                delay: index * delay,
            }}
            style={styles.container}
        >
            <TouchableOpacity
                style={styles.touchable}
                onPress={onPress}
            >
                <View style={[styles.iconContainer, { backgroundColor }]}>
                    {icon}
                    {badge ? (
                        <View style={styles.badge}>
                            <CustomText
                                label={badge.toString()}
                                fontSize={10}
                                fontFamily={Fonts.Inter_Bold}
                                color={colors.white}
                            />
                        </View>
                    ) : null}
                </View>
                {/* <CustomText
                    label={label}
                    fontSize={13}
                    fontFamily={Fonts.Inter_Medium}
                    color={colors.black_1}
                    marginTop={8}
                    textAlign="center"
                /> */}
                <Text style={styles.label}>{label}</Text>
            </TouchableOpacity>
        </MotiView>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    touchable: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    },
    badge: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: colors.red,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: colors.white,
        paddingHorizontal: 4,
    },
    label: {
        ...font(13, 600, 'Inter'),
        color: colors.black_1,
        marginTop: 8,
        textAlign: 'center',
    },
});

export default ActionBox;
