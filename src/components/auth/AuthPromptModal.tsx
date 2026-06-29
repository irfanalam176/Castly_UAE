import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { correctSize } from '../../utils';
import LockIcon from '../../assets/svg/common/LockIcon';
import AppText from '../common/AppText';

interface AuthPromptModalProps {
  visible: boolean;
  onClose: () => void;
  onLogin: () => void;
}

const AuthPromptModal: React.FC<AuthPromptModalProps> = ({
  visible,
  onClose,
  onLogin,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.container} onPress={() => {}}>
          {/* Icon or illustration */}
          <View style={styles.iconContainer}>
            <LockIcon width={20} height={20} />
          </View>

          <AppText style={styles.title}>Sign in Required</AppText>
          <AppText style={styles.subtitle}>
            Create an account or sign in to access this feature and start
            getting booked.
          </AppText>

          <TouchableOpacity
            style={styles.loginBtn}
            activeOpacity={0.8}
            onPress={onLogin}
          >
            <AppText style={styles.loginBtnText}>Sign In</AppText>
          </TouchableOpacity>


          <TouchableOpacity onPress={onClose} hitSlop={8}>
            <AppText style={styles.cancelText}>Maybe Later</AppText>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default AuthPromptModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: correctSize(24),
    paddingTop: correctSize(32),
    paddingBottom: correctSize(40),
    alignItems: 'center',
  },
  iconContainer: {
    width: correctSize(64),
    height: correctSize(64),
    borderRadius: correctSize(32),
    backgroundColor: colors.lightBlue_5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: correctSize(16),
  },
  icon: {
    fontSize: 28,
  },
  title: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 20,
    color: colors.darkgray_1,
    marginBottom: correctSize(8),
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_3,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: correctSize(28),
  },
  loginBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    width: '100%',
    paddingVertical: correctSize(16),
    alignItems: 'center',
    marginBottom: correctSize(12),
  },
  loginBtnText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 15,
    color: colors.darkgray_1,
  },
  signUpBtn: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 14,
    width: '100%',
    paddingVertical: correctSize(16),
    alignItems: 'center',
    marginBottom: correctSize(20),
  },
  signUpBtnText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 15,
    color: colors.darkgray_1,
  },
  cancelText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 13,
    color: colors.gray_3,
  },
});