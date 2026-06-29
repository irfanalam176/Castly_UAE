import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { correctSize } from '../../utils';
import AppText from '../common/AppText';

interface AnnouncementModalProps {
  visible: boolean;
  message: string;
  onClose: () => void;
}

const AnnouncementModal = ({ visible, message, onClose }: AnnouncementModalProps) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity style={styles.sheet} activeOpacity={1} onPress={() => {}}>
          <View style={styles.iconWrapper}>
            <AppText style={styles.icon}>📢</AppText>
          </View>

          <AppText style={styles.title}>Announcement</AppText>
          <AppText style={styles.message}>{message}</AppText>

          <TouchableOpacity style={styles.button} onPress={onClose} activeOpacity={0.85}>
            <AppText style={styles.buttonText}>Got it</AppText>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: correctSize(24),
  },
  sheet: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: correctSize(24),
    paddingVertical: correctSize(28),
    width: '100%',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.lightBlue_5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: correctSize(16),
  },
  icon: {
    fontSize: 28,
  },
  title: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 18,
    color: colors.darkgray_1,
    marginBottom: correctSize(10),
  },
  message: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_3,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: correctSize(28),
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: correctSize(14),
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 15,
    color: colors.darkgray_1,
  },
});

export default AnnouncementModal;