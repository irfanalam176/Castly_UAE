import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { stackRoutes } from './screenIds';
import Home from '../screens/Tabs/Home';
import Search from '../screens/Tabs/Search';
import Applications from '../screens/Tabs/Applications';
import Messages from '../screens/Tabs/Messages';
import UserProfile from '../screens/Tabs/UserProfile';
import Icons from '../components/vectorIcons/Icons';
import { colors } from '../utils/colors';
import { correctSize, isIOS } from '../utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import UIReview from '../screens/Tabs/UIReview';
import HomeIcon from '../components/vectorIcons/HomeIcon';
import WalletIcon from '../components/vectorIcons/WalletIcon';
import BriefCaseIcon from '../components/vectorIcons/BriefCaseIcon';
import ChatIcon from '../components/vectorIcons/ChatIcon';
import UserIcon from '../components/vectorIcons/UserIcon';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.gray,
                tabBarStyle: {
                    height: !isIOS ? correctSize(68) : correctSize(78),
                    paddingBottom: !isIOS
                        ? insets.bottom - correctSize(42)
                        : insets.bottom - correctSize(10),
                    marginBottom: !isIOS ? insets.bottom : 0,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontFamily: 'Inter-Medium',
                    marginBottom: 5,
                }
            }}
        >
            <Tab.Screen
                name={stackRoutes.Home}
                component={Home}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <HomeIcon fillColor={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.Search}
                component={Search}
                options={{
                    tabBarLabel: 'Wallet',
                    tabBarIcon: ({ color, size }) => (
                        <WalletIcon fillColor={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.Applications}
                component={Applications}
                options={{
                    tabBarLabel: 'Applications',
                    tabBarIcon: ({ color, size }) => (
                        <BriefCaseIcon fillColor={color}/>
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.Messages}
                component={Messages}
                options={{
                    tabBarLabel: 'Messages',
                    tabBarIcon: ({ color, size }) => (
                        <ChatIcon fillColor={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.UserProfile}
                component={UserProfile}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        <UserIcon fillColor={color} />
                    ),
                }}
            />
            {/* {__DEV__ ? (
                <Tab.Screen
                    name={'ui'}
                    component={UIReview}
                    options={{
                        tabBarLabel: 'UI Review',
                        tabBarIcon: ({ color, size }) => (
                            <Icons family="FontAwesome6" name="user" size={size} color={color} />
                        ),
                    }}
                />) : null} */}
        </Tab.Navigator>
    );
};

export default TabNavigator;
