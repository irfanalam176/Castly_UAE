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
import { useGetProfileQuery } from '../services/profileAPI';
import VerificationKycUpload from '../screens/Tabs/kyc/VerificationKycUpload';
import { ActivityIndicator } from 'react-native';

const Stack = createNativeStackNavigator();
const AuthStack = createNativeStackNavigator();
const OnboardingStack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name={stackRoutes.Login} component={Login} />
      <AuthStack.Screen name={stackRoutes.SignUp} component={SignUp} />
      <AuthStack.Screen name={stackRoutes.Otp} component={Otp} />

      <AuthStack.Screen
        name={stackRoutes.EmailVerification}
        component={EmailVerification}
      />
      <AuthStack.Screen
        name={stackRoutes.NewPassword}
        component={NewPassword}
      />
      <AuthStack.Screen
        name={stackRoutes.PasswordReset}
        component={PasswordReset}
      />
      
    </AuthStack.Navigator>
  );
};

const OnboardingNavigator = ({ initialRoute }: { initialRoute: string }) => {
  return (
    <OnboardingStack.Navigator 
      screenOptions={{ headerShown: false, gestureEnabled: false }}
      initialRouteName={initialRoute}
    >
      <OnboardingStack.Screen 
        name={stackRoutes.Profile} 
        component={Profile}
      />
      <OnboardingStack.Screen
        name={stackRoutes.UploadPhoto}
        component={UploadPhoto}
      />
      <OnboardingStack.Screen
        name={stackRoutes.SkillsScreen}
        component={SkillsScreen}
      />
      <OnboardingStack.Screen
        name={stackRoutes.PersonalInfoScreen}
        component={PersonalInfoScreen}
      />
      <OnboardingStack.Screen
        name={stackRoutes.PortfolioScreen}
        component={PortfolioScreen}
      />
      <OnboardingStack.Screen
        name={stackRoutes.PaymentInfoScreen}
        component={PaymentInfoScreen}
      />
         <Stack.Screen
            name={stackRoutes.VerificationKyc}
            component={VerificationKyc}
          />
         <Stack.Screen
            name={stackRoutes.VerificationKycUpload}
            component={VerificationKycUpload}
          />
    </OnboardingStack.Navigator>
  );
};

const MainNavigator = () => {
  const { isLoggedIn,hasCompletedKyc } = useSelector((state: any) => state.user);

  const { data, isLoading, isFetching } = useGetProfileQuery(undefined, {
    skip: !isLoggedIn,
  });
  
  const userData = data?.data;

  // Determine which screen to show based on profile completion
  const getInitialScreen = () => {
    if (!userData && isLoggedIn){
        return stackRoutes.TabNavigator;
    };

    // Check profile completion in order
    if (!userData?.name) {
      return stackRoutes.Profile;
    }
    if (!userData?.media || userData?.media.length === 0) {
      return stackRoutes.UploadPhoto;
    }
    if (!userData?.skills || userData?.skills.length === 0) {
      return stackRoutes.SkillsScreen;
    }
    if (!userData?.measurements) {
      return stackRoutes.PersonalInfoScreen;
    }
    if (!userData?.userBankAccounts || userData?.userBankAccounts.length === 0) {
      return stackRoutes.PaymentInfoScreen;
    }
      if (!hasCompletedKyc) {   //we have to change this to api kyc logic
      return stackRoutes.VerificationKycUpload; 
    }
    
    return stackRoutes.TabNavigator;
    // Profile is complete, show main app
  };

  const initialScreen = getInitialScreen();

  // Show loading state while fetching profile - MUST wait for data before rendering
  if (isLoggedIn && isLoading) {
    return <ActivityIndicator/>
  }

  const isProfileComplete = initialScreen === stackRoutes.TabNavigator;

  return (
    <Stack.Navigator 
      key={isProfileComplete ? 'complete' : 'incomplete'}
      screenOptions={{ headerShown: false }}
    >
      {!isLoggedIn ? (
        // Auth Stack
        <Stack.Screen name="Auth" component={AuthNavigator} />
      ) : isProfileComplete ? (
        // Main App - Profile Complete
        <Stack.Group>
          <Stack.Screen
            name={stackRoutes.TabNavigator}
            component={TabNavigator}
          />
          <Stack.Screen
            name={stackRoutes.Notifications}
            component={Notifications}
          />
          <Stack.Screen
            name={stackRoutes.ApplicationsDetail}
            component={ApplicationsDetail}
          />
          <Stack.Screen
            name={stackRoutes.ApplicationStatus}
            component={ApplicationStatus}
          />
          <Stack.Screen name={stackRoutes.JobStart} component={JobStart} />
          <Stack.Screen
            name={stackRoutes.BookingRequest}
            component={BookingRequest}
          />
          <Stack.Screen
            name={stackRoutes.ApplyForJob}
            component={ApplyForJob}
          />
          <Stack.Screen
            name={stackRoutes.ReviewApplication}
            component={ReviewApplication}
          />
          <Stack.Screen name={stackRoutes.ChatScreen} component={ChatScreen} />
          <Stack.Screen
            name={stackRoutes.WithDrawMoney}
            component={WithDrawMoney}
          />
          <Stack.Screen
            name={stackRoutes.TransactionHistory}
            component={TransactionHistory}
          />
          <Stack.Screen
            name={stackRoutes.PaymentStatus}
            component={PaymentStatus}
          />
          <Stack.Screen name={stackRoutes.HelpCenter} component={HelpCenter} />
          
          {/* Onboarding screens accessible for editing */}
          <Stack.Screen 
            name={stackRoutes.Profile} 
            component={Profile}
          />
          <Stack.Screen
            name={stackRoutes.UploadPhoto}
            component={UploadPhoto}
          />
          <Stack.Screen
            name={stackRoutes.SkillsScreen}
            component={SkillsScreen}
          />
          <Stack.Screen
            name={stackRoutes.PersonalInfoScreen}
            component={PersonalInfoScreen}
          />
          <Stack.Screen
            name={stackRoutes.PortfolioScreen}
            component={PortfolioScreen}
          />
          <Stack.Screen
            name={stackRoutes.PaymentInfoScreen}
            component={PaymentInfoScreen}
          />
             <Stack.Screen
            name={stackRoutes.VerificationKyc}
            component={VerificationKyc}
          />
             <Stack.Screen
            name={stackRoutes.VerificationKycUpload}
            component={VerificationKycUpload}
          />
        </Stack.Group>
      ) : (
        // Onboarding Flow - Profile Incomplete
        <Stack.Screen 
          name="Onboarding" 
          children={() => <OnboardingNavigator initialRoute={initialScreen || stackRoutes.Profile} />}
        />
      )}
    </Stack.Navigator>
  );
};

export default MainNavigator;