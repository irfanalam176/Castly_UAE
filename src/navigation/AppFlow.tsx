import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { stackRoutes } from './screenIds';

import Profile from '../screens/Portfolio/Profile';
import UploadPhoto from '../screens/Portfolio/UploadPhoto';
import SkillsScreen from '../screens/Portfolio/SkillsScreen';
import PersonalInfoScreen from '../screens/Portfolio/PersonalInfoScreen';
import PortfolioScreen from '../screens/Portfolio/PortfolioScreen';
import PaymentInfoScreen from '../screens/Portfolio/PaymentInfoScreen';
import VerificationKyc from '../screens/Tabs/kyc/VerificationKyc';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator();

const AppFlow = () => {
  const { hasCompletedKyc } = useSelector((state: any) => state.user);
  const userData = useSelector((state: any) => state.userData);

  const getInitialRoute = () => {
    if (!userData.profile) return stackRoutes.Profile;
    if (!userData.headShot || !userData.fullBody || !userData.casual)
      return stackRoutes.UploadPhoto;
    if (!userData.skills) return stackRoutes.SkillsScreen;
    if (!userData.measurements) return stackRoutes.PersonalInfoScreen;
    if (!userData.portfolio) return stackRoutes.PortfolioScreen;
    if (!userData.bankDetails) return stackRoutes.PaymentInfoScreen;
    if (!hasCompletedKyc) return stackRoutes.VerificationKyc;

    return stackRoutes.TabNavigator;
  };

  return (
    <Stack.Navigator
      initialRouteName={getInitialRoute()}
      screenOptions={{ headerShown: false }}
    >
      {/* Onboarding */}
      <Stack.Screen name={stackRoutes.Profile} component={Profile} />
      <Stack.Screen name={stackRoutes.UploadPhoto} component={UploadPhoto} />
      <Stack.Screen name={stackRoutes.SkillsScreen} component={SkillsScreen} />
      <Stack.Screen name={stackRoutes.PersonalInfoScreen} component={PersonalInfoScreen} />
      <Stack.Screen name={stackRoutes.PortfolioScreen} component={PortfolioScreen} />
      <Stack.Screen name={stackRoutes.PaymentInfoScreen} component={PaymentInfoScreen} />

      {/* KYC */}
      <Stack.Screen name={stackRoutes.VerificationKyc} component={VerificationKyc} />

      {/* Main App */}
      <Stack.Screen name={stackRoutes.TabNavigator} component={TabNavigator} />
    </Stack.Navigator>
  );
};

export default AppFlow;