import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from './src/navigation/RootNavigator';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, persistor, RootState } from './src/redux/stores/store';
import { PersistGate } from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_CLIENT_ID } from '@env';
import SplashScreen from 'react-native-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAccessToken, logout } from './src/redux/reducers/userSlice';
import { useRefreshTokenMutation } from './src/services/authApi';
import { stackRoutes } from './src/navigation/screenIds';

const AppContent = () => {
  const [isReady, setIsReady] = React.useState(false);
  const dispatch = useDispatch();
  const [refreshToken] = useRefreshTokenMutation();
  const accessToken = useSelector((state: RootState) => state.user.accessToken);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const storedRefreshToken = await AsyncStorage.getItem('refreshToken');
        if (!storedRefreshToken) return;

        const res = await refreshToken({ refreshToken: storedRefreshToken }).unwrap();
        await AsyncStorage.setItem('refreshToken', res.tokens.refreshToken);
        dispatch(setAccessToken(res.tokens.accessToken));
      } catch (err) {
        dispatch(logout());
      }
    };

    bootstrap();
  }, []);

  return (
    <PersistGate persistor={persistor} onBeforeLift={() => setIsReady(true)}>
      {isReady && (
        <RootNavigator
          onReady={() => SplashScreen.hide()}
          initialRouteName={accessToken ? stackRoutes.TabNavigator : stackRoutes.WelcomeScreen}
        />
      )}
    </PersistGate>
  );
};

const App = () => {

  return (
    <KeyboardProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Provider store={store}>
          <AppContent />
        </Provider>
        <Toast />
      </GestureHandlerRootView>
    </KeyboardProvider>
  );
};

export default App;