import React, { useEffect, useRef, useState } from 'react';
import { BackHandler, Platform } from 'react-native';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import MainNavigator from './MainNavigator';
import Toast from 'react-native-toast-message';

const RootNavigator = ({ onReady }: { onReady?: () => void }) => {
  const navigationRef = useNavigationContainerRef();
  const [lastBackPress, setLastBackPress] = useState(0);

  useEffect(() => {
    const backAction = () => {
      if (Platform.OS !== 'android') return false;

      const canGoBack = navigationRef.isReady() && navigationRef.canGoBack();

      if (canGoBack) {
        // Let React Navigation handle the back button
        return false;
      }

      // At the root screen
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
    <NavigationContainer ref={navigationRef} onReady={onReady}>
      <MainNavigator />
    </NavigationContainer>
  );
};
export default RootNavigator;
