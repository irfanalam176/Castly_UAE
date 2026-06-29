// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { View, StyleSheet, Pressable, Text } from 'react-native';
// import Animated, {
//   useAnimatedStyle,
//   withSpring,
//   withTiming,
//   useSharedValue,
// } from 'react-native-reanimated';
// import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
// import { stackRoutes } from './screenIds';
// import Home from '../screens/Tabs/home/Home';
// import UserProfile from '../screens/Tabs/UserProfile';
// import { colors } from '../utils/colors';
// import { correctSize, isIOS } from '../utils';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { TabParamList } from './navigationTypes';
// import CompassIcon from '../assets/svg/tabs/CompassIcon';
// import FolderIcon from '../assets/svg/tabs/FolderIcon';
// import WalletIcon from '../assets/svg/tabs/WalletIcon';
// import ChatIcon from '../assets/svg/tabs/ChatIcon';
// import ProfileIcon from '../assets/svg/tabs/ProfileIcon';
// import MyJobs from '../screens/Tabs/myJobs/MyJobs';
// import Messages from '../screens/Tabs/chat/Messages';
// import Payments from '../screens/Tabs/payments/Payments';
// import { useGetUnreadCountQuery } from '../services/messageApi';
// import { useSelector } from 'react-redux';
// import { RootState } from '../redux/stores/store';

// const Tab = createBottomTabNavigator<TabParamList>();

// interface AnimatedTabButtonProps {
//   children: React.ReactNode;
//   onPress: () => void;
//   isFocused: boolean;
//   label: string;
//   badge?: number; // ADD
// }

// interface IconProps {
//   fillColor: string;
// }

// const AnimatedTabButton: React.FC<AnimatedTabButtonProps> = ({
//   children,
//   onPress,
//   isFocused,
//   label,
//   badge, // ADD
// }) => {
//   const iconTranslateY = useSharedValue(0);
//   const iconOpacity = useSharedValue(1);
//   const labelTranslateY = useSharedValue(20);
//   const labelOpacity = useSharedValue(0);
//   const dotScale = useSharedValue(0);

//   React.useEffect(() => {
//     if (isFocused) {
//       iconTranslateY.value = withSpring(-25, { damping: 15, stiffness: 150 });
//       iconOpacity.value = withTiming(0, { duration: 250 });
//       labelTranslateY.value = withSpring(0, { damping: 15, stiffness: 150 });
//       labelOpacity.value = withTiming(1, { duration: 250 });
//       dotScale.value = withSpring(1, { damping: 12, stiffness: 200 });
//     } else {
//       iconTranslateY.value = withSpring(0, { damping: 15, stiffness: 150 });
//       iconOpacity.value = withTiming(1, { duration: 250 });
//       labelTranslateY.value = withSpring(20, { damping: 15, stiffness: 150 });
//       labelOpacity.value = withTiming(0, { duration: 250 });
//       dotScale.value = withSpring(0, { damping: 12, stiffness: 200 });
//     }
//   }, [isFocused]);

//   const animatedIconStyle = useAnimatedStyle(() => ({
//     transform: [{ translateY: iconTranslateY.value }],
//     opacity: iconOpacity.value,
//   }));

//   const animatedLabelStyle = useAnimatedStyle(() => ({
//     transform: [{ translateY: labelTranslateY.value }],
//     opacity: labelOpacity.value,
//   }));

//   const animatedDotStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: dotScale.value }],
//   }));

//   return (
//     <Pressable onPress={onPress} style={styles.tabButton}>
//       <View style={styles.tabContent}>
//         <Animated.View style={[styles.iconWrapper, animatedIconStyle]}>
//           {children}
//           {/* Badge on icon */}
//           {!!badge && badge > 0 && (
//             <View style={styles.badge}>
//               <AppText style={styles.badgeText}>{badge > 99 ? '99+' : badge}</AppText>
//             </View>
//           )}
//         </Animated.View>

//         <Animated.Text
//           style={[
//             styles.tabLabel,
//             { color: colors.darkgray },
//             animatedLabelStyle,
//           ]}
//         >
//           {label}
//         </Animated.Text>

//         <Animated.View style={[styles.dot, animatedDotStyle]} />
//       </View>
//     </Pressable>
//   );
// };

// // ── Custom Tab Bar ────────────────────────────────────────────────────────────

// const CustomTabBar: React.FC<BottomTabBarProps> = ({
//   state,
//   descriptors,
//   navigation,
// }) => {
//   const insets = useSafeAreaInsets();
//   const accessToken = useSelector((state: RootState) => state.user.accessToken);

//   const { data: unreadData } = useGetUnreadCountQuery(undefined, {
//     skip: !accessToken,
//     pollingInterval: 30000, // refresh every 30s as safety net
//   });

//   const unreadCount = unreadData?.unread ?? 0;

//   return (
//     <View
//       style={[
//         styles.tabBar,
//         {
//           height: !isIOS ? correctSize(68) : correctSize(78),
//           paddingBottom: !isIOS
//             ? insets.bottom - correctSize(42)
//             : insets.bottom - correctSize(10),
//           marginBottom: !isIOS ? insets.bottom : 0,
//         },
//       ]}
//     >
//       {state.routes.map((route, index) => {
//         const { options } = descriptors[route.key];
//         const label =
//           options.tabBarLabel !== undefined
//             ? options.tabBarLabel
//             : options.title !== undefined
//             ? options.title
//             : route.name;
//         const Icon = options.tabBarIcon as any;
//         const isFocused = state.index === index;

//         const onPress = () => {
//           const event = navigation.emit({
//             type: 'tabPress',
//             target: route.key,
//             canPreventDefault: true,
//           });

//           if (!isFocused && !event.defaultPrevented) {
//             navigation.navigate(route.name);
//           }
//         };

//         // Only show badge on Messages tab
//         const isMessagesTab = route.name === stackRoutes.Messages;
//         const badge = isMessagesTab ? unreadCount : undefined;

//         return (
//           <AnimatedTabButton
//             key={route.key}
//             onPress={onPress}
//             isFocused={isFocused}
//             label={typeof label === 'string' ? label : route.name}
//             badge={badge}
//           >
//             {Icon && (
//               <Icon fillColor={isFocused ? colors.primary : colors.gray} />
//             )}
//           </AnimatedTabButton>
//         );
//       })}
//     </View>
//   );
// };

// const TabNavigator: React.FC = () => {
//   return (
//     <Tab.Navigator
//       screenOptions={{ headerShown: false }}
//       tabBar={props => <CustomTabBar {...props} />}
//     >
//       <Tab.Screen
//         name={stackRoutes.Home}
//         component={Home}
//         options={{
//           tabBarLabel: 'Discover',
//           tabBarIcon: ({ color }: { color: string }) => <CompassIcon />,
//         }}
//       />
//       <Tab.Screen
//         name={stackRoutes.Wallet}
//         component={MyJobs}
//         options={{
//           tabBarLabel: 'My Jobs',
//           tabBarIcon: ({ color }: { color: string }) => <FolderIcon />,
//         }}
//       />
//       <Tab.Screen
//         name={stackRoutes.Payments}
//         component={Payments}
//         options={{
//           tabBarLabel: 'Payments',
//           tabBarIcon: ({ color }: { color: string }) => <WalletIcon />,
//         }}
//       />
//       <Tab.Screen
//         name={stackRoutes.Messages}
//         component={Messages}
//         options={{
//           tabBarLabel: 'Messages',
//           tabBarIcon: ({ color }: { color: string }) => <ChatIcon />,
//         }}
//       />
//       <Tab.Screen
//         name={stackRoutes.UserProfile}
//         component={UserProfile}
//         options={{
//           tabBarLabel: 'Profile',
//           tabBarIcon: ({ color }: { color: string }) => <ProfileIcon />,
//         }}
//       />
//     </Tab.Navigator>
//   );
// };

// const styles = StyleSheet.create({
//   tabBar: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     borderTopWidth: 1,
//     borderTopColor: '#f0f0f0',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//   },
//   tabButton: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   tabContent: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     height: correctSize(50),
//     position: 'relative',
//   },
//   iconWrapper: {
//     position: 'absolute',
//     top: correctSize(8),
//   },
//   tabLabel: {
//     fontSize: 12,
//     fontFamily: 'Inter-Medium',
//     position: 'absolute',
//     top: correctSize(12),
//     color: colors.black,
//   },
//   dot: {
//     width: 6,
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: colors.primary,
//     position: 'absolute',
//     bottom: correctSize(8),
//   },
//   // ── Badge ────────────────────────────────────────────────────────
//   badge: {
//     position: 'absolute',
//     top: -correctSize(6),
//     right: -correctSize(8),
//     minWidth: correctSize(16),
//     height: correctSize(16),
//     borderRadius: correctSize(8),
//     backgroundColor: colors.red,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: correctSize(3),
//     borderWidth: 1.5,
//     borderColor: colors.white,
//   },
//   badgeText: {
//     fontSize: 9,
//     color: colors.white,
//     fontFamily: 'Inter-Bold',
//     lineHeight: correctSize(12),
//   },
// });

// export default TabNavigator;

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { stackRoutes } from './screenIds';
import Home from '../screens/Tabs/home/Home';
import UserProfile from '../screens/Tabs/UserProfile';
import { colors } from '../utils/colors';
import { correctSize, isIOS } from '../utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabParamList } from './navigationTypes';
import CompassIcon from '../assets/svg/tabs/CompassIcon';
import FolderIcon from '../assets/svg/tabs/FolderIcon';
import WalletIcon from '../assets/svg/tabs/WalletIcon';
import ChatIcon from '../assets/svg/tabs/ChatIcon';
import ProfileIcon from '../assets/svg/tabs/ProfileIcon';
import MyJobs from '../screens/Tabs/myJobs/MyJobs';
import Messages from '../screens/Tabs/chat/Messages';
import Payments from '../screens/Tabs/payments/Payments';
import { useGetUnreadCountQuery } from '../services/messageApi';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/stores/store';
import { useAuthGuard } from '../hooks/useAuthGuard';
import AuthPromptModal from '../components/auth/AuthPromptModal';
import AppText from '../components/common/AppText';

const Tab = createBottomTabNavigator<TabParamList>();

// Tabs that do NOT require a token
const PUBLIC_TABS: string[] = [stackRoutes.Home];

interface AnimatedTabButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  isFocused: boolean;
  label: string;
  badge?: number;
}

const AnimatedTabButton: React.FC<AnimatedTabButtonProps> = ({
  children,
  onPress,
  isFocused,
  label,
  badge,
}) => {
  const iconTranslateY = useSharedValue(0);
  const iconOpacity = useSharedValue(1);
  const labelTranslateY = useSharedValue(20);
  const labelOpacity = useSharedValue(0);
  const dotScale = useSharedValue(0);

  React.useEffect(() => {
    if (isFocused) {
      iconTranslateY.value = withSpring(-25, { damping: 15, stiffness: 150 });
      iconOpacity.value = withTiming(0, { duration: 250 });
      labelTranslateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      labelOpacity.value = withTiming(1, { duration: 250 });
      dotScale.value = withSpring(1, { damping: 12, stiffness: 200 });
    } else {
      iconTranslateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      iconOpacity.value = withTiming(1, { duration: 250 });
      labelTranslateY.value = withSpring(20, { damping: 15, stiffness: 150 });
      labelOpacity.value = withTiming(0, { duration: 250 });
      dotScale.value = withSpring(0, { damping: 12, stiffness: 200 });
    }
  }, [isFocused]);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: iconTranslateY.value }],
    opacity: iconOpacity.value,
  }));

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: labelTranslateY.value }],
    opacity: labelOpacity.value,
  }));

  const animatedDotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: dotScale.value }],
  }));

  return (
    <Pressable onPress={onPress} style={styles.tabButton}>
      <View style={styles.tabContent}>
        <Animated.View style={[styles.iconWrapper, animatedIconStyle]}>
          {children}
          {!!badge && badge > 0 && (
            <View style={styles.badge}>
              <AppText style={styles.badgeText}>{badge > 99 ? '99+' : badge}</AppText>
            </View>
          )}
        </Animated.View>

        <Animated.Text
          style={[
            styles.tabLabel,
            { color: colors.darkgray },
            animatedLabelStyle,
          ]}
          allowFontScaling={false} maxFontSizeMultiplier={1}
        >
          {label}
        </Animated.Text>

        <Animated.View style={[styles.dot, animatedDotStyle]} />
      </View>
    </Pressable>
  );
};

// ── Custom Tab Bar ────────────────────────────────────────────────────────────

const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const accessToken = useSelector((s: RootState) => s.user.accessToken);

  const {
    authModalVisible,
    requireAuth,
    handleLogin,
    handleClose,
  } = useAuthGuard();

  const { data: unreadData } = useGetUnreadCountQuery(undefined, {
    skip: !accessToken,
    pollingInterval: 30000,
  });

  const unreadCount = unreadData?.unread ?? 0;

  return (
    <View
      style={[
        styles.tabBar,
        {
          height: !isIOS ? correctSize(68) : correctSize(78),
          paddingBottom: !isIOS
            ? insets.bottom - correctSize(42)
            : insets.bottom - correctSize(10),
          marginBottom: !isIOS ? insets.bottom : 0,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;
        const Icon = options.tabBarIcon as any;
        const isFocused = state.index === index;
        const isProtected = !PUBLIC_TABS.includes(route.name);

        const onPress = () => {
          const isProtected = !PUBLIC_TABS.includes(route.name);
          if (isProtected) {
            const allowed = requireAuth();
            if (!allowed) return;
          }
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const isMessagesTab = route.name === stackRoutes.Messages;
        const badge = isMessagesTab ? unreadCount : undefined;

        return (
          <AnimatedTabButton
            key={route.key}
            onPress={onPress}
            isFocused={isFocused}
            label={typeof label === 'string' ? label : route.name}
            badge={badge}
          >
            {Icon && (
              <Icon fillColor={isFocused ? colors.primary : colors.gray} />
            )}
          </AnimatedTabButton>
        );
      })}

        <AuthPromptModal
      visible={authModalVisible}
      onClose={handleClose}
      onLogin={handleLogin}
    />
    </View>
  );
};

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen
        name={stackRoutes.Home}
        component={Home}
        options={{
          tabBarLabel: 'Discover',
          tabBarIcon: ({ color }: { color: string }) => <CompassIcon />,
        }}
      />
      <Tab.Screen
        name={stackRoutes.Wallet}
        component={MyJobs}
        options={{
          tabBarLabel: 'My Jobs',
          tabBarIcon: ({ color }: { color: string }) => <FolderIcon />,
        }}
      />
      <Tab.Screen
        name={stackRoutes.Payments}
        component={Payments}
        options={{
          tabBarLabel: 'Payments',
          tabBarIcon: ({ color }: { color: string }) => <WalletIcon />,
        }}
      />
      <Tab.Screen
        name={stackRoutes.Messages}
        component={Messages}
        options={{
          tabBarLabel: 'Messages',
          tabBarIcon: ({ color }: { color: string }) => <ChatIcon />,
        }}
      />
      <Tab.Screen
        name={stackRoutes.UserProfile}
        component={UserProfile}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }: { color: string }) => <ProfileIcon />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    height: correctSize(50),
    position: 'relative',
  },
  iconWrapper: {
    position: 'absolute',
    top: correctSize(8),
  },
  tabLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    position: 'absolute',
    top: correctSize(12),
    color: colors.black,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    position: 'absolute',
    bottom: correctSize(8),
  },
  badge: {
    position: 'absolute',
    top: -correctSize(6),
    right: -correctSize(8),
    minWidth: correctSize(16),
    height: correctSize(16),
    borderRadius: correctSize(8),
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: correctSize(3),
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  badgeText: {
    fontSize: 9,
    color: colors.white,
    fontFamily: 'Inter-Bold',
    lineHeight: correctSize(12),
  },
});

export default TabNavigator;
