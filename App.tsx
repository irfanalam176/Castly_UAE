import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from './src/navigation/RootNavigator';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, persistor, RootState } from './src/redux/stores/store';
import { PersistGate } from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_CLIENT_ID } from '@env';
import SplashScreen from 'react-native-splash-screen';
import { setTokens, logout } from './src/redux/reducers/userSlice';
import { useRefreshTokenMutation } from './src/services/authApi';
import { stackRoutes } from './src/navigation/screenIds';
import { StatsCard } from './src/components/StatsCard';
import { disconnectSocket, initSocket } from './src/services/socket';
import {
  createNotificationChannel,
  requestNotificationPermission,
} from './src/services/notifications';
import { createNavigationContainerRef } from '@react-navigation/native';
import { AppStackParamList } from './src/navigation/navigationTypes';
import { messageApi, useMessagesInboxQuery } from './src/services/messageApi';
import { useConfigQuery } from './src/services/publicPlateformApi';
import { setConfig } from './src/redux/reducers/configSlice';
import { toastConfig } from './src/components/common/AppToast';
const hasDraft = (onboarding: RootState['onboarding']): boolean => {
  // Step is past 1, or any meaningful field has been filled in
  if (onboarding.currentStep > 1) return true;
  return (
    onboarding.fullName.trim().length > 0 ||
    onboarding.email.trim().length > 0 ||
    onboarding.phoneNumber.trim().length > 0
  );
};

export const navigationRef = createNavigationContainerRef<AppStackParamList>();
const AppContent = () => {
  const [isReady, setIsReady] = React.useState(false);
  const [isBootstrapping, setIsBootstrapping] = React.useState(true);
  const dispatch = useDispatch();
  const [refreshTokenMutation] = useRefreshTokenMutation();
  const { data: configData, isSuccess: isConfigSuccess } = useConfigQuery(undefined);

  const accessToken = useSelector((state: RootState) => state.user.accessToken);
  const isLogin = useSelector((state: RootState) => state.user.isLogin);
  const storedRefreshToken = useSelector(
    (state: RootState) => state.user.refreshToken,
  );
  const onboarding = useSelector((state: RootState) => state.onboarding);

  // it is used to just show notifications
  useMessagesInboxQuery(undefined, {
    skip: !accessToken,
  });

  useEffect(() => {
    if (isConfigSuccess && configData) {
      dispatch(
        setConfig({
          platformFeePercent: configData.platformFeePercent,
          maintenanceMode: configData.maintenanceMode,
          minimumWithdrawalAed: configData.minimumWithdrawalAed,
        })
      );
    }
  }, [isConfigSuccess, configData]);

  useEffect(() => {
    if (!accessToken) {
      store.dispatch({ type: 'socket/destroy' });
      disconnectSocket();
      store.dispatch(messageApi.util.resetApiState());
      return;
    }

    const setup = async () => {
      await createNotificationChannel();
      await requestNotificationPermission();

      const socket = initSocket(accessToken);

      // Wait for connection before attaching middleware listeners
      if (socket.connected) {
        store.dispatch({ type: 'socket/init' });
      } else {
        socket.once('connect', () => {
          store.dispatch({ type: 'socket/init' });
        });
      }
    };

    setup();

    return () => {
      store.dispatch({ type: 'socket/destroy' });
      disconnectSocket();
    };
  }, [accessToken]);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        if (!storedRefreshToken) return;

        const res = await refreshTokenMutation({
          refreshToken: storedRefreshToken,
        }).unwrap();
        dispatch(
          setTokens({
            accessToken: res.tokens.accessToken,
            refreshToken: res.tokens.refreshToken,
          }),
        );
      } catch (err) {
        dispatch(logout());
      } finally {
        setIsBootstrapping(false);
      }
    };

    bootstrap();
  }, []);

  const initialRouteName = React.useMemo(() => {
    if (accessToken && isLogin) return stackRoutes.TabNavigator;
    // Has token AND completed onboarding — go to app
    if (accessToken && onboarding.isComplete) return stackRoutes.TabNavigator;

    // Has token but onboarding incomplete — resume signup
    if (accessToken && !onboarding.isComplete && hasDraft(onboarding))
      return stackRoutes.SignUp;

    // No token but has a draft — resume signup
    if (isReady && hasDraft(onboarding)) return stackRoutes.SignUp;

    // Fresh start — guest mode lands directly on Home
    return stackRoutes.TabNavigator;
  }, [accessToken, isReady, onboarding]);

  return (
    <PersistGate persistor={persistor} onBeforeLift={() => setIsReady(true)}>
      {isReady && isConfigSuccess && !isBootstrapping && (  // ← guards moved here
        <RootNavigator
          onReady={() => SplashScreen.hide()}
          initialRouteName={
            configData?.maintenanceMode
              ? stackRoutes.Maintenance
              : initialRouteName
          }
          isMaintenance={configData?.maintenanceMode ?? false}
          isAuthenticated={!!accessToken && (isLogin || onboarding.isComplete)}
          isBootstrapping={isBootstrapping}
        />
      )}
    </PersistGate>
  );
};

const App = () => {
  return (
    <KeyboardProvider>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Provider store={store}>
            {__DEV__ ? <StatsCard /> : null}
            <AppContent />
          </Provider>
          <Toast config={toastConfig} />
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </KeyboardProvider>
  );
};

export default App;
