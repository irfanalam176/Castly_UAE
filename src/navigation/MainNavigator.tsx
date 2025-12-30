import { createNativeStackNavigator } from '@react-navigation/native-stack';
const MainStack = createNativeStackNavigator();
import { stackRoutes } from './screenIds';
import Login from '../screens/Login';
import SignUp from '../screens/SignUp';
import Otp from '../screens/Otp';
import Profile from '../screens/Portfolio/Profile';
import UploadPhoto from '../screens/Portfolio/UploadPhoto';

const MainNavigator = () => {
  return (
    <MainStack.Navigator
      screenOptions={{ headerShown: false }}
      >
        <MainStack.Screen name={stackRoutes.Login} component={Login} />
        <MainStack.Screen name={stackRoutes.SignUp} component={SignUp} />
        <MainStack.Screen name={stackRoutes.Profile} component={Profile} />
        <MainStack.Screen name={stackRoutes.Otp} component={Otp} />
        <MainStack.Screen name={stackRoutes.UploadPhoto} component={UploadPhoto} />
    </MainStack.Navigator>
  );
};

export default MainNavigator;

