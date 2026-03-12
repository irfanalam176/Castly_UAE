// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { useSelector } from 'react-redux';
// import { stackRoutes } from './screenIds';

// import Profile from '../screens/Portfolio/Profile';
// import UploadPhoto from '../screens/Portfolio/UploadPhoto';
// import SkillsScreen from '../screens/Portfolio/SkillsScreen';
// import PersonalInfoScreen from '../screens/Portfolio/PersonalInfoScreen';
// import PortfolioScreen from '../screens/Portfolio/PortfolioScreen';
// import PaymentInfoScreen from '../screens/Portfolio/PaymentInfoScreen';
// import VerificationKyc from '../screens/Tabs/kyc/VerificationKyc';
// import TabNavigator from './TabNavigator';

// const Stack = createNativeStackNavigator();

// const AppFlow = () => {
//   const { hasCompletedKyc } = useSelector((state: any) => state.user);
//   const userData = useSelector((state: any) => state.userData);

//   const getInitialRoute = () => {
//     if (!userData.profile) return stackRoutes.Profile;
//     if (!userData.headShot || !userData.fullBody || !userData.casual)
//       return stackRoutes.UploadPhoto;
//     if (!userData.skills) return stackRoutes.SkillsScreen;
//     if (!userData.measurements) return stackRoutes.PersonalInfoScreen;
//     if (!userData.portfolio) return stackRoutes.PortfolioScreen;
//     if (!userData.bankDetails) return stackRoutes.PaymentInfoScreen;
//     if (!hasCompletedKyc) return stackRoutes.VerificationKyc;

//     return stackRoutes.TabNavigator;
//   };

//   return (
//     <Stack.Navigator
//       initialRouteName={getInitialRoute()}
//       screenOptions={{ headerShown: false }}
//     >
//       {/* Onboarding */}
//       <Stack.Screen name={stackRoutes.Profile} component={Profile} />
//       <Stack.Screen name={stackRoutes.UploadPhoto} component={UploadPhoto} />
//       <Stack.Screen name={stackRoutes.SkillsScreen} component={SkillsScreen} />
//       <Stack.Screen name={stackRoutes.PersonalInfoScreen} component={PersonalInfoScreen} />
//       <Stack.Screen name={stackRoutes.PortfolioScreen} component={PortfolioScreen} />
//       <Stack.Screen name={stackRoutes.PaymentInfoScreen} component={PaymentInfoScreen} />

//       {/* KYC */}
//       <Stack.Screen name={stackRoutes.VerificationKyc} component={VerificationKyc} />

//       {/* Main App */}
//       <Stack.Screen name={stackRoutes.TabNavigator} component={TabNavigator} />
//     </Stack.Navigator>
//   );
// };

// export default AppFlow;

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
import VerificationKycUpload from '../screens/Tabs/kyc/VerificationKycUpload';
import TabNavigator from './TabNavigator';
import Notifications from '../screens/Notifications';
import ApplicationsDetail from '../screens/Tabs/applications/ApplicationsDetail';
import ApplicationStatus from '../screens/Tabs/applications/ApplicationStatus';
import JobStart from '../screens/Tabs/applications/JobStart';
import BookingRequest from '../screens/Tabs/applications/BookingRequest';
import ApplyForJob from '../screens/Tabs/applications/ApplyForJob';
import ReviewApplication from '../screens/Tabs/applications/ReviewApplication';
import ChatScreen from '../screens/Tabs/chat/ChatScreen';
import WithDrawMoney from '../screens/Tabs/kyc/WithDrawMoney';
import TransactionHistory from '../screens/Tabs/kyc/TransactionHistory';
import PaymentStatus from '../screens/Tabs/kyc/PaymentStatus';
import HelpCenter from '../screens/HelpCenter/HelpCenter';
import Filter from '../screens/Tabs/Filter';
import { RootState } from '../redux/stores/store';
import ApplyJobScreen from '../screens/Tabs/applications/ApplyJobScreen';

const Stack = createNativeStackNavigator();

const AppFlow = () => {
  const { hasCompletedKyc } = useSelector((state: RootState) => state.user);
  const userData = useSelector((state: RootState) => state.userData);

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
      // initialRouteName={getInitialRoute()}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={stackRoutes.TabNavigator} component={TabNavigator} />
      {/* Onboarding */}
      <Stack.Screen name={stackRoutes.Profile} component={Profile} />
      <Stack.Screen name={stackRoutes.UploadPhoto} component={UploadPhoto} />
      <Stack.Screen name={stackRoutes.SkillsScreen} component={SkillsScreen} />
      <Stack.Screen name={stackRoutes.PersonalInfoScreen} component={PersonalInfoScreen} />
      <Stack.Screen name={stackRoutes.PortfolioScreen} component={PortfolioScreen} />
      <Stack.Screen name={stackRoutes.PaymentInfoScreen} component={PaymentInfoScreen} />

      {/* KYC */}
      <Stack.Screen name={stackRoutes.VerificationKyc} component={VerificationKyc} />
      <Stack.Screen name={stackRoutes.VerificationKycUpload} component={VerificationKycUpload} />

      {/* Main App */}
      {/* <Stack.Screen name={stackRoutes.TabNavigator} component={TabNavigator} /> */}

      {/* Notifications */}
      <Stack.Screen name={stackRoutes.Notifications} component={Notifications} />

      {/* Applications */}
      <Stack.Screen name={stackRoutes.ApplyJobScreen} component={ApplyJobScreen} />
      <Stack.Screen name={stackRoutes.ApplicationsDetail} component={ApplicationsDetail} />
      <Stack.Screen name={stackRoutes.ApplicationStatus} component={ApplicationStatus} />
      <Stack.Screen name={stackRoutes.JobStart} component={JobStart} />
      <Stack.Screen name={stackRoutes.BookingRequest} component={BookingRequest} />
      <Stack.Screen name={stackRoutes.ApplyForJob} component={ApplyForJob} />
      <Stack.Screen name={stackRoutes.ReviewApplication} component={ReviewApplication} />

      {/* Chat */}
      <Stack.Screen name={stackRoutes.ChatScreen} component={ChatScreen} />

      {/* Wallet / Payments */}
      <Stack.Screen name={stackRoutes.WithDrawMoney} component={WithDrawMoney} />
      <Stack.Screen name={stackRoutes.TransactionHistory} component={TransactionHistory} />
      <Stack.Screen name={stackRoutes.PaymentStatus} component={PaymentStatus} />

      {/* Misc */}
      <Stack.Screen name={stackRoutes.HelpCenter} component={HelpCenter} />
      <Stack.Screen name={stackRoutes.Filter} component={Filter} />
    </Stack.Navigator>
  );
};

export default AppFlow;