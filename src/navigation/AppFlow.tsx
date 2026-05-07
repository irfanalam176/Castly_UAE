import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { stackRoutes } from './screenIds';

import TabNavigator from './TabNavigator';
import ApplicationsDetail from '../screens/Tabs/applications/ApplicationsDetail';
import ChatScreen from '../screens/Tabs/chat/ChatScreen';
import ApplyJobScreen from '../screens/Tabs/applications/applyJob/ApplyJobScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import Login from '../screens/Login';
import SignUp from '../screens/SignUp';
import StartBrowsing from '../screens/onboarding/StartBrowsing';
import ApplicationSubmit from '../screens/Tabs/applications/applyJob/ApplicationSubmit';
import EmailVerification from '../screens/EmailVerification';
import Otp from '../screens/Otp';
import NewPassword from '../screens/NewPassword';
import PasswordReset from '../screens/PasswordReset';
import BookingDetails from '../screens/Tabs/myJobs/BookingDetails';
import VerificationOTP from '../screens/VerificationOTP';
import Maintenance from '../screens/Maintenance';
import HotPicks from '../screens/Tabs/home/HotPicks';

const Stack = createNativeStackNavigator();

const AppFlow = ({ initialRouteName }: { initialRouteName?: string }) => {
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName ?? stackRoutes.WelcomeScreen}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name={stackRoutes.WelcomeScreen}
        component={WelcomeScreen}
      />

      <Stack.Screen name={stackRoutes.Login} component={Login} />
      <Stack.Screen name={stackRoutes.SignUp} component={SignUp} />
      <Stack.Screen
        name={stackRoutes.StartBrowsing}
        component={StartBrowsing}
      />
      <Stack.Screen
        name={stackRoutes.VerificationOTP}
        component={VerificationOTP}
      />
      <Stack.Screen name={stackRoutes.TabNavigator} component={TabNavigator} />
    
      <Stack.Screen
        name={stackRoutes.ApplyJobScreen}
        component={ApplyJobScreen}
      />
      <Stack.Screen
        name={stackRoutes.ApplicationsDetail}
        component={ApplicationsDetail}
      />

      <Stack.Screen name={stackRoutes.ApplicationSubmit} component={ApplicationSubmit} />

      <Stack.Screen
        name={stackRoutes.ChatScreen}
        component={ChatScreen}
      />

      <Stack.Screen
        name={stackRoutes.EmailVerification}
        component={EmailVerification}
      />
      <Stack.Screen
        name={stackRoutes.Otp}
        component={Otp}
      />
      <Stack.Screen
        name={stackRoutes.NewPassword}
        component={NewPassword}
      />
      <Stack.Screen
        name={stackRoutes.PasswordReset}
        component={PasswordReset}
      />
      <Stack.Screen
        name={stackRoutes.BookingDetails}
        component={BookingDetails}
      />
      <Stack.Screen
        name={stackRoutes.Maintenance}
        component={Maintenance}
      />
      <Stack.Screen
        name={stackRoutes.HotPicks}
        component={HotPicks}
      />

    </Stack.Navigator>
  );
};

export default AppFlow;
