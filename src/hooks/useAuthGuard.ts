import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState } from '../redux/stores/store';
import { stackRoutes } from '../navigation/screenIds';

export function useAuthGuard() {
  const token = useSelector((s: RootState) => s.user.accessToken);
  const isVerify = useSelector((s: RootState) => s.user.isVerify);
  const navigation = useNavigation<any>();
  const [authModalVisible, setAuthModalVisible] = useState(false);

  function requireAuth(action?: () => void) {
    if (!isVerify) {
      setAuthModalVisible(true);
      return false;
    }
    action?.();
    return true;
  }

  function handleLogin() {
    setAuthModalVisible(false);
    navigation.navigate(stackRoutes.Login);
  }

  function handleSignUp() {
    setAuthModalVisible(false);
    navigation.navigate(stackRoutes.SignUp);
  }

  function handleClose() {
    setAuthModalVisible(false);
  }

  return {
    authModalVisible,
    requireAuth,
    handleLogin,
    handleSignUp,
    handleClose,
  };
}