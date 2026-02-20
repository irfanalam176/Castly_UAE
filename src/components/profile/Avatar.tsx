import React, { useMemo } from 'react';
import { View, StyleSheet, Image, Text, ViewStyle, ImageStyle, TextStyle } from 'react-native';
import { colors } from '../../utils/colors';
import { font } from '../../utils/font';
import { correctSize } from '../../utils';
import FastImage,{ImageStyle as FastImageStyle } from 'react-native-fast-image';

interface AvatarProps {
    uri?: string | null;
    name?: string;
    size?: number;
    containerStyle?: FastImageStyle;
    imageStyle?: FastImageStyle;
    textStyle?: TextStyle;
    backgroundColor?: string;
    textColor?: string;
}

const Avatar = ({
    uri,
    name,
    size = 50,
    containerStyle,
    imageStyle,
    textStyle,
    backgroundColor = colors.gray_2,
    textColor = colors.white,
}: AvatarProps) => {
    const initials = useMemo(() => {
        if (!name) return '';
        const nameParts = name.trim().split(' ');
        if (nameParts.length === 1) {
            return nameParts[0].substring(0, 2).toUpperCase();
        }
        return (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
    }, [name]);

    const dynamicStyle = {
        width: correctSize(size),
        height: correctSize(size),
        borderRadius: correctSize(size) / 2,
    };

    if (uri) {
        return (
           <View>
             <FastImage
                source={{ uri }}
                style={[dynamicStyle, styles.image, imageStyle, containerStyle]}
                resizeMode={FastImage.resizeMode.cover}
            />
           </View>
        );
    }

    return (
        <View style={[styles.container, dynamicStyle, { backgroundColor }, containerStyle]}>
            <Text style={[styles.text, { fontSize: correctSize(size) * 0.4, color: textColor }, textStyle]}>
                {initials}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: colors.gray_2,
    },
    image: {
        backgroundColor: colors.gray_1,
        
    },
    text: {
        ...font(16, 600, 'Inter'),
        textAlign: 'center',
        color: colors.white,
    },
});

export default Avatar;
