import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../../utils/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isIOS } from '../../utils';

export default function ScreenWrapper({ children, pH }: any) {
    const insets = useSafeAreaInsets();
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={colors.white}
            />
            <View style={[styles.container, { paddingHorizontal: pH }, isIOS ? {} : { paddingBottom: insets.bottom + 16 }]}>
                {children}
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.white },
    container: {
        flex: 1,
    }
})