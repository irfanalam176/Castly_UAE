import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { useLayoutEffect, useState } from 'react';
import { images } from '../../assets/images';
import Icons from '../vectorIcons/Icons';
import { colors } from '../../utils/colors';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/reducers/userSlice';
import { CommonActions, useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import { resetUserProfileData } from '../../redux/reducers/userDataSlice';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { RootState } from '../../redux/stores/store';

interface LogoHeaderProps {
  showClose?: boolean;
  onGoback?: () => void;
}
export default function LogoHeader({
  showClose = true,
  onGoback,
}: LogoHeaderProps) {
  const { isLoggedIn, userData } = useSelector((state: RootState) => state.user);
  const isCompleted = userData?.name && userData?.gender && userData?.dob;
  const dispatch = useDispatch();
  const navigation = useNavigation();
  // STATES
  const [canGoBack, setCanGoBack] = useState(false);

  useLayoutEffect(() => {
    setCanGoBack(navigation.canGoBack());
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FastImage
        source={images.logo}
        style={styles.imgStyle}
        resizeMode={FastImage.resizeMode.contain}
      />

      {showClose && (
        <TouchableOpacity
          onPress={async () => {
            if (onGoback) {
              onGoback();
              return;
            }
            if (canGoBack) {
              navigation.goBack();
            } else if (isLoggedIn && !isCompleted) {
              dispatch(logout());
              await GoogleSignin.signOut();
              dispatch(resetUserProfileData());
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'Auth' }],
                }),
              );
            } else {
              // Default close action if needed, or maybe navigation.goBack() isn't available but we want to close something?
              // For now, if we can't go back and we aren't in that specific auth state, we essentially do nothing or just log.
              console.log(
                'Close action triggered but no back history or auth logout condition met.',
              );
            }
          }}
        >
          <Icons
            family={'MaterialDesignIcons'}
            name={canGoBack ? 'keyboard-backspace' : 'close'}
            color={colors.black_1}
            size={25}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  imgStyle: {
    height: 50,
    width: 120,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
