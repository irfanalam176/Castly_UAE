import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import {
  CompositeNavigationProp,
  NavigatorScreenParams,
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type AppStackParamList = {
  WelcomeScreen: undefined;
  StartBrowsing: undefined;

  Login: undefined;
  SignUp: undefined;

  // Onboarding
  Profile: undefined;
  UploadPhoto: undefined;
  SkillsScreen: undefined;
  PersonalInfoScreen: undefined;
  PortfolioScreen: undefined;
  PaymentInfoScreen: undefined;

  // KYC
  VerificationKyc: undefined;
  VerificationKycUpload: { documentType: string } | undefined;

  // Main App
  TabNavigator: undefined;

  // Notifications
  Notifications: undefined;

  // Applications
  ApplicationsDetail: { id: string };
  ApplicationStatus: { id: string };
  JobStart: { id: string };
  BookingRequest: undefined;
  ApplyForJob: { id: string };
  ReviewApplication: { applicationId: string };

  // Chat
  ChatScreen: undefined;

  // Wallet
  WithDrawMoney: undefined;
  TransactionHistory: undefined;
  PaymentStatus: { transactionId: string };

  // Misc
  HelpCenter: undefined;
  Filter: undefined;
};

export type TabParamList = {
  Home: undefined;
  Wallet: undefined;
  ApplicationsStack: undefined;
  Messages: undefined;
  UserProfile: undefined;
};

export type NavProp = NativeStackNavigationProp<AppStackParamList>;

export type HomeNavProp = BottomTabNavigationProp<TabParamList> &
  NativeStackNavigationProp<AppStackParamList>;
