import React from 'react';
import { StyleSheet, View } from 'react-native';
import ActionBox from './ActionBox';
import { colors } from '../../utils/colors';
import FileIcon from '../../assets/svg/Home/FileIcon';
import CalendarIcon from '../../assets/svg/Home/CalendarIcon';
import WalletIcon from '../../assets/svg/Home/WalletIcon';
import MessageIcon from '../../assets/svg/Home/MessageIcon';
import { correctSize } from '../../utils';

const QuickActions = () => {
    const actions = [
        {
            id: 1,
            label: 'Applications',
            icon: <FileIcon />,
            iconColor: '#535661',
            backgroundColor: '#F0F0FF',
            onPress: () => console.log('Applications Pressed'),
        },
        {
            id: 2,
            label: 'Bookings',
            icon: <CalendarIcon />,
            iconColor: '#535661',
            backgroundColor: '#FFEFF7',
            onPress: () => console.log('Bookings Pressed'),
        },
        {
            id: 3,
            label: 'Wallet',
            icon: <WalletIcon />,
            iconColor: '#535661',
            backgroundColor: '#E2FCE9',
            onPress: () => console.log('Wallet Pressed'),
        },
        {
            id: 4,
            label: 'Messages',
            icon: <MessageIcon fill={colors.black_1} />,
            iconColor: '#E86C3E',
            backgroundColor: '#FFF8DB',
            badge: 3,
            onPress: () => console.log('Messages Pressed'),
        },
    ];

    return (
        <View style={styles.container}>
            {actions.map((action, index) => (
                <ActionBox
                    key={action.id}
                    index={index}
                    label={action.label}
                    icon={action.icon}
                    iconColor={action.iconColor}
                    backgroundColor={action.backgroundColor}
                    onPress={action.onPress}
                    badge={action.badge}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: correctSize(16),
        marginTop: 10,
        marginBottom: 20,
    },
});

export default QuickActions;
