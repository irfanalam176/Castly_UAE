import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { stackRoutes } from './screenIds';
import Home from '../screens/Tabs/Home';
import Search from '../screens/Tabs/Search';
import Applications from '../screens/Tabs/Applications';
import Messages from '../screens/Tabs/Messages';
import UserProfile from '../screens/Tabs/userProfile/UserProfile';
import Icons from '../components/vectorIcons/Icons';
import { colors } from '../utils/colors';
import { correctSize, isIOS } from '../utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import UIReview from '../screens/Tabs/UIReview';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.orange,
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
                        <Icons family="FontAwesome6" name="house" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.Search}
                component={Search}
                options={{
                    tabBarLabel: 'Search',
                    tabBarIcon: ({ color, size }) => (
                        <Icons family="FontAwesome" name="search" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.Applications}
                component={Applications}
                options={{
                    tabBarLabel: 'Applications',
                    tabBarIcon: ({ color, size }) => (
                        <Icons family="FontAwesome6" name="briefcase" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.Messages}
                component={Messages}
                options={{
                    tabBarLabel: 'Messages',
                    tabBarIcon: ({ color, size }) => (
                        <Icons family="FontAwesome6" name="message" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name={stackRoutes.UserProfile}
                component={UserProfile}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        <Icons family="FontAwesome6" name="user" size={size} color={color} />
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
