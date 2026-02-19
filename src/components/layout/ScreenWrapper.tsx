// import { StatusBar, StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../../utils/colors';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { correctSize, isIOS } from '../../utils';

// export default function ScreenWrapper({ children, pH }: any) {
//     const insets = useSafeAreaInsets();
//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <StatusBar
//                 barStyle="dark-content"
//                 backgroundColor={colors.white}
//             />
//             <View style={[styles.container, { paddingHorizontal: pH }, isIOS ? {} : { /*paddingBottom: insets.bottom + 16*/ }]}>
//                 {children}
//             </View>
//         </SafeAreaView>
//     )
// }

// const styles = StyleSheet.create({
//     safeArea: { flex: 1, backgroundColor: colors.white },
//     container: {
//         flex: 1,
//     }
// })
import React, { ReactNode } from 'react';
import { View, ScrollView, StyleSheet, StatusBar, StyleProp, ViewStyle } from 'react-native';
interface containerProps {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
    scrollable?: boolean;
}


const ScreenWrapper: React.FC<containerProps> = ({ children, style, scrollable = false }) => {
    const inset = useSafeAreaInsets()
    return (
        <SafeAreaView style={[styles.safeArea, { paddingBottom: inset.bottom }]} edges={["top"]}>
            <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />
            {scrollable ? (
                <ScrollView contentContainerStyle={[styles.container, style]} showsVerticalScrollIndicator={false}>
                    {children}
                </ScrollView>
            ) : (
                <View style={[styles.container, style]}>
                    {children}
                </View>
            )}
        </SafeAreaView>
    );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.white,
    },
    container: {
        flex: 1,
    },
});