import React, { useEffect, useRef, useState } from 'react';
import { BackHandler, Platform } from 'react-native';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import MainNavigator from './MainNavigator';
import Toast from 'react-native-toast-message';
import { linkingConfig } from './linkingConfig';
import { stackRoutes } from './screenIds';

type Props = {
  onReady?: () => void;
  initialRouteName?: string;
  isMaintenance: boolean;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
};

const RootNavigator = ({
  onReady,
  initialRouteName,
  isMaintenance,
  isAuthenticated,
  isBootstrapping,
}: Props) => {
  const navigationRef = useNavigationContainerRef();
  const [lastBackPress, setLastBackPress] = useState(0);
  const [isNavReady, setIsNavReady] = useState(false);
  const wasAuthenticatedRef = useRef(isAuthenticated);

  // ── Maintenance ──────────────────────────────────────────
  function resetToMaintenance() {
    navigationRef.reset({
      index: 0,
      routes: [{ name: stackRoutes.Maintenance }],
    });
  }

  // ── Logout ───────────────────────────────────────────────
  useEffect(() => {
    if (!isNavReady || isBootstrapping) return;
    if (isMaintenance) {
      resetToMaintenance();
      return;
    }
    if (!isAuthenticated && wasAuthenticatedRef.current) {
      navigationRef.reset({
        index: 0,
        routes: [{ name: stackRoutes.TabNavigator }],
      });
    }
    wasAuthenticatedRef.current = isAuthenticated;
  }, [isAuthenticated, isBootstrapping, isNavReady]);

  // ── Back handler ─────────────────────────────────────────
  useEffect(() => {
    const backAction = () => {
      if (Platform.OS !== 'android') return false;

      const canGoBack = navigationRef.isReady() && navigationRef.canGoBack();
      if (canGoBack) return false;

      const now = Date.now();
      if (lastBackPress && now - lastBackPress < 2000) {
        BackHandler.exitApp();
        return true;
      }

      setLastBackPress(now);
      Toast.show({
        type: 'info',
        text1: 'Press back again to quit',
        position: 'top',
        visibilityTime: 2000,
      });
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [lastBackPress, navigationRef]);

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linkingConfig}
      onReady={() => {
        setIsNavReady(true);
        onReady?.();
      }}
    >
      <MainNavigator initialRouteName={initialRouteName} />
    </NavigationContainer>
  );
};

export default RootNavigator;
