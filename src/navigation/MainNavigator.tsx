import { createNativeStackNavigator } from '@react-navigation/native-stack';
const MainStack = createNativeStackNavigator();
import { stackRoutes } from './screenIds';
import Login from '../screens/Login';
import SignUp from '../screens/SignUp';
import Otp from '../screens/Otp';
import Profile from '../screens/Portfolio/Profile';
import UploadPhoto from '../screens/Portfolio/UploadPhoto';
import SkillsScreen from '../screens/Portfolio/Skills';
import PersonalInfoScreen from '../screens/Portfolio/PersonalInfo/PersonalInfoScreen';
import PortfolioScreen from '../screens/Portfolio/PortfolioScreen/PortfolioScreen';
import PaymentInfoScreen from '../screens/Portfolio/PaymentInfoScreen/PaymentInfoScreen';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';

const InitalStack = ({ navigation }: any) => {
  const { userData } = useSelector((state: any) => state.user)
  const isLoggedIn = Object.keys(userData).length > 0;
  useEffect(() => {
    checkUser()
  }, []);
  const checkUser = () => {
    if (isLoggedIn) {
      navigation.reset({
        index: 0,
        routes: [{ name: stackRoutes.Profile }],
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: stackRoutes.Login }],
      });
    }
  }
  return null;
}

const MainNavigator = () => {
  return (
    <MainStack.Navigator
      screenOptions={{ headerShown: false }}
    >
      <MainStack.Screen name={stackRoutes.initalStack} component={InitalStack} />
      <MainStack.Screen name={stackRoutes.Login} component={Login} />
      <MainStack.Screen name={stackRoutes.Profile} component={Profile} />
      <MainStack.Screen name={stackRoutes.SignUp} component={SignUp} />
      <MainStack.Screen name={stackRoutes.Otp} component={Otp} />
      <MainStack.Screen name={stackRoutes.UploadPhoto} component={UploadPhoto} />
      <MainStack.Screen name={stackRoutes.SkillsScreen} component={SkillsScreen} />
      <MainStack.Screen name={stackRoutes.PersonalInfoScreen} component={PersonalInfoScreen} />
      <MainStack.Screen name={stackRoutes.PortfolioScreen} component={PortfolioScreen} />
      <MainStack.Screen name={stackRoutes.PaymentInfoScreen} component={PaymentInfoScreen} />
    </MainStack.Navigator>
  );
};

export default MainNavigator;

