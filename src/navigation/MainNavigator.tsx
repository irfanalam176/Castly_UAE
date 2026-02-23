// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { useSelector } from 'react-redux';
// import { stackRoutes } from './screenIds';
// import Login from '../screens/Login';
// import SignUp from '../screens/SignUp';
// import Otp from '../screens/Otp';
// import UploadPhoto from '../screens/Portfolio/UploadPhoto';
// import SkillsScreen from '../screens/Portfolio/SkillsScreen';
// import PortfolioScreen from '../screens/Portfolio/PortfolioScreen';
// import PaymentInfoScreen from '../screens/Portfolio/PaymentInfoScreen';
// import TabNavigator from './TabNavigator';
// import Profile from '../screens/Portfolio/Profile';
// import Notifications from '../screens/Notifications';
// import PersonalInfoScreen from '../screens/Portfolio/PersonalInfoScreen';
// import ApplicationsDetail from '../screens/Tabs/applications/ApplicationsDetail';
// import ApplicationStatus from '../screens/Tabs/applications/ApplicationStatus';
// import JobStart from '../screens/Tabs/applications/JobStart';
// import BookingRequest from '../screens/Tabs/applications/BookingRequest';
// import ApplyForJob from '../screens/Tabs/applications/ApplyForJob';
// import ReviewApplication from '../screens/Tabs/applications/ReviewApplication';
// import ChatScreen from '../screens/Tabs/chat/ChatScreen';
// import WithDrawMoney from '../screens/Tabs/kyc/WithDrawMoney';
// import TransactionHistory from '../screens/Tabs/kyc/TransactionHistory';
// import PaymentStatus from '../screens/Tabs/kyc/PaymentStatus';
// import VerificationKyc from '../screens/Tabs/kyc/VerificationKyc';
// import HelpCenter from '../screens/HelpCenter/HelpCenter';
// import EmailVerification from '../screens/EmailVerification';
// import NewPassword from '../screens/NewPassword';
// import PasswordReset from '../screens/PasswordReset';
// import { useGetProfileQuery } from '../services/profileAPI';

// const Stack = createNativeStackNavigator();
// const AuthStack = createNativeStackNavigator();

// const AuthNavigator = () => {
//   return (
//     <AuthStack.Navigator screenOptions={{ headerShown: false }}>
//       <AuthStack.Screen name={stackRoutes.Login} component={Login} />
//       <AuthStack.Screen name={stackRoutes.SignUp} component={SignUp} />
//       <AuthStack.Screen name={stackRoutes.Otp} component={Otp} />

//       <AuthStack.Screen
//         name={stackRoutes.EmailVerification}
//         component={EmailVerification}
//       />
//       <AuthStack.Screen
//         name={stackRoutes.NewPassword}
//         component={NewPassword}
//       />
//       <AuthStack.Screen
//         name={stackRoutes.PasswordReset}
//         component={PasswordReset}
//       />
      
//     </AuthStack.Navigator>
//   );
// };

// const MainNavigator = () => {
//   const { isLoggedIn, hasCompleteProfile, hasCompletedKyc } = useSelector(
//     (state: any) => state.user,
//   );

//   const { data, isSuccess, isError } = useGetProfileQuery();
//     const { data: userData } = data ?? {};
    
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       {!isLoggedIn ? (
//         // Auth Stack
//         <Stack.Screen name="Auth" component={AuthNavigator} />
//       ) : !hasCompleteProfile ? (
//         // Onboarding Flow
//         <Stack.Group>
//           <Stack.Screen name={stackRoutes.Profile} component={Profile} />
//           <Stack.Screen
//             name={stackRoutes.UploadPhoto}
//             component={UploadPhoto}
//           />
//           <Stack.Screen
//             name={stackRoutes.SkillsScreen}
//             component={SkillsScreen}
//           />
//           <Stack.Screen
//             name={stackRoutes.PersonalInfoScreen}
//             component={PersonalInfoScreen}
//           />
//           <Stack.Screen
//             name={stackRoutes.PortfolioScreen}
//             component={PortfolioScreen}
//           />
//           <Stack.Screen
//             name={stackRoutes.PaymentInfoScreen}
//             component={PaymentInfoScreen}
//           />
//         </Stack.Group>
//       ) : !hasCompletedKyc ? (
//         <Stack.Group>
//           <Stack.Screen
//             name={stackRoutes.VerificationKyc}
//             component={VerificationKyc}
//           />
//         </Stack.Group>
//       ) : (
//         // Main App
//         <Stack.Group>
//           <Stack.Screen
//             name={stackRoutes.TabNavigator}
//             component={TabNavigator}
//           />
//           <Stack.Screen
//             name={stackRoutes.Notifications}
//             component={Notifications}
//           />
//           <Stack.Screen
//             name={stackRoutes.ApplicationsDetail}
//             component={ApplicationsDetail}
//           />
//           <Stack.Screen
//             name={stackRoutes.ApplicationStatus}
//             component={ApplicationStatus}
//           />
//           <Stack.Screen name={stackRoutes.JobStart} component={JobStart} />
//           <Stack.Screen
//             name={stackRoutes.BookingRequest}
//             component={BookingRequest}
//           />
//           <Stack.Screen
//             name={stackRoutes.ApplyForJob}
//             component={ApplyForJob}
//           />
//           <Stack.Screen
//             name={stackRoutes.ReviewApplication}
//             component={ReviewApplication}
//           />
//           <Stack.Screen name={stackRoutes.ChatScreen} component={ChatScreen} />

//           <Stack.Screen
//             name={stackRoutes.WithDrawMoney}
//             component={WithDrawMoney}
//           />
//           <Stack.Screen
//             name={stackRoutes.TransactionHistory}
//             component={TransactionHistory}
//           />
//           <Stack.Screen
//             name={stackRoutes.PaymentStatus}
//             component={PaymentStatus}
//           />

//           <Stack.Screen name={stackRoutes.HelpCenter} component={HelpCenter} />
//         </Stack.Group>
//       )}
//     </Stack.Navigator>
//   );
// };

// export default MainNavigator;
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { stackRoutes } from './screenIds';
import Login from '../screens/Login';
import SignUp from '../screens/SignUp';
import Otp from '../screens/Otp';
import UploadPhoto from '../screens/Portfolio/UploadPhoto';
import SkillsScreen from '../screens/Portfolio/SkillsScreen';
import PortfolioScreen from '../screens/Portfolio/PortfolioScreen';
import PaymentInfoScreen from '../screens/Portfolio/PaymentInfoScreen';
import TabNavigator from './TabNavigator';
import Profile from '../screens/Portfolio/Profile';
import Notifications from '../screens/Notifications';
import PersonalInfoScreen from '../screens/Portfolio/PersonalInfoScreen';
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
import VerificationKyc from '../screens/Tabs/kyc/VerificationKyc';
import HelpCenter from '../screens/HelpCenter/HelpCenter';
import EmailVerification from '../screens/EmailVerification';
import NewPassword from '../screens/NewPassword';
import PasswordReset from '../screens/PasswordReset';
import VerificationKycUpload from '../screens/Tabs/kyc/VerificationKycUpload';
import Filter from '../screens/Tabs/Filter';
import AppFlow from './AppFlow';
import AuthNavigator from './AuthNavigator';

const Stack = createNativeStackNavigator();

// const MainNavigator = () => {
//   const { isLoggedIn, hasCompletedKyc } = useSelector((state: any) => state.user);
//   const userData = useSelector((state: any) => state.userData);

//   const getInitialScreen = (): string => {
//     if (!isLoggedIn) return 'Auth';
//     if (!userData.profile) return stackRoutes.Profile;
//     if (!userData.headShot || !userData.fullBody || !userData.casual) return stackRoutes.UploadPhoto;
//     if (!userData.skills) return stackRoutes.SkillsScreen;
//     if (!userData.measurements) return stackRoutes.PersonalInfoScreen;
//     if (!userData.portfolio) return stackRoutes.PortfolioScreen;
//     if (!userData.bankDetails) return stackRoutes.PaymentInfoScreen;
//     if (!hasCompletedKyc) return stackRoutes.VerificationKyc;
//     return stackRoutes.TabNavigator;
//   };

//   const initialScreen = getInitialScreen();

//   return (
//     // key forces remount when initial screen changes (e.g. login/logout)
//     <Stack.Navigator
//       key={initialScreen}
//       initialRouteName={initialScreen}
//       screenOptions={{ headerShown: false }}
//     >
//       {/* Auth Screens */}
//       <Stack.Screen name="Auth" component={AuthNavigator} />

//       {/* Onboarding Screens */}
//       <Stack.Screen name={stackRoutes.Profile} component={Profile} />
//       <Stack.Screen name={stackRoutes.UploadPhoto} component={UploadPhoto} />
//       <Stack.Screen name={stackRoutes.SkillsScreen} component={SkillsScreen} />
//       <Stack.Screen name={stackRoutes.PersonalInfoScreen} component={PersonalInfoScreen} />
//       <Stack.Screen name={stackRoutes.PortfolioScreen} component={PortfolioScreen} />
//       <Stack.Screen name={stackRoutes.PaymentInfoScreen} component={PaymentInfoScreen} />

//       {/* KYC Screens */}
//       <Stack.Screen name={stackRoutes.VerificationKyc} component={VerificationKyc} />
//       <Stack.Screen name={stackRoutes.VerificationKycUpload} component={VerificationKycUpload} />

//       {/* Main App Screens */}
//       <Stack.Screen name={stackRoutes.TabNavigator} component={TabNavigator} />
//       <Stack.Screen name={stackRoutes.Notifications} component={Notifications} />
//       <Stack.Screen name={stackRoutes.ApplicationsDetail} component={ApplicationsDetail} />
//       <Stack.Screen name={stackRoutes.ApplicationStatus} component={ApplicationStatus} />
//       <Stack.Screen name={stackRoutes.JobStart} component={JobStart} />
//       <Stack.Screen name={stackRoutes.BookingRequest} component={BookingRequest} />
//       <Stack.Screen name={stackRoutes.ApplyForJob} component={ApplyForJob} />
//       <Stack.Screen name={stackRoutes.ReviewApplication} component={ReviewApplication} />
//       <Stack.Screen name={stackRoutes.ChatScreen} component={ChatScreen} />
//       <Stack.Screen name={stackRoutes.WithDrawMoney} component={WithDrawMoney} />
//       <Stack.Screen name={stackRoutes.TransactionHistory} component={TransactionHistory} />
//       <Stack.Screen name={stackRoutes.PaymentStatus} component={PaymentStatus} />
//       <Stack.Screen name={stackRoutes.Filter} component={Filter} />
//       <Stack.Screen name={stackRoutes.HelpCenter} component={HelpCenter} />
//     </Stack.Navigator>
//   );
// };

// // Kept as a local component since it's only used here
// const AuthStack = createNativeStackNavigator();
// const AuthNavigator = () => {
//   return (
//     <AuthStack.Navigator screenOptions={{ headerShown: false }}>
//       <AuthStack.Screen name={stackRoutes.Login} component={Login} />
//       <AuthStack.Screen name={stackRoutes.SignUp} component={SignUp} />
//       <AuthStack.Screen name={stackRoutes.Otp} component={Otp} />
//       <AuthStack.Screen name={stackRoutes.EmailVerification} component={EmailVerification} />
//       <AuthStack.Screen name={stackRoutes.NewPassword} component={NewPassword} />
//       <AuthStack.Screen name={stackRoutes.PasswordReset} component={PasswordReset} />
//     </AuthStack.Navigator>
//   );
// };
const MainNavigator = () => {
  const { isLoggedIn } = useSelector((state: any) => state.user);

  return (

    isLoggedIn? <AppFlow/>:
     <AuthNavigator/> 
  );
};

export default MainNavigator;