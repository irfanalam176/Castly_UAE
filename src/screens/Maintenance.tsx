import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../utils/colors';
import { Fonts } from '../assets/fonts';
import { correctSize } from '../utils';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/reducers/userSlice';
import Icons from '../components/vectorIcons/Icons';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import { stackRoutes } from '../navigation/screenIds';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NavProp } from '../navigation/navigationTypes';
import CustomButton from '../components/common/CustomButton';
import AppText from '../components/common/AppText';

const Maintenance = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useDispatch();

  const handleExit = () => {
    dispatch(logout());

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: stackRoutes.WelcomeScreen }],
      }),
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.iconWrapper}>
          <Icons
            family="FontAwesome6"
            name="wrench"
            size={44}
            color={colors.amber}
          />
        </View>

        <AppText style={styles.title}>Under maintenance</AppText>
        <AppText style={styles.subtitle}>
          We're making some improvements to give you a better experience. We'll
          be back up shortly. Thank you for your patience.
        </AppText>

        <CustomButton
          title="Exit App"
          onPress={handleExit}
          style={styles.exitButton}
          textStyle={styles.exitButtonText}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.lightBlue_5,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: correctSize(32),
  },
  iconWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FAEEDA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: correctSize(28),
  },
  title: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 22,
    color: colors.darkgray_1,
    marginBottom: correctSize(12),
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_3,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: correctSize(48),
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    backgroundColor: colors.white,
    borderWidth: 0.5,
    borderColor: colors.gray,
    borderRadius: 12,
    padding: correctSize(16),
    marginBottom: correctSize(32),
  },
  infoText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 13,
    color: colors.gray_3,
    flex: 1,
    lineHeight: 20,
  },
  infoTextBold: {
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  exitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: correctSize(14),
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  exitButtonText: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 15,
    color: colors.darkgray_1,
  },
});

export default Maintenance;
