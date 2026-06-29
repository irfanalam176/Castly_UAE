import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import React, { useRef } from 'react';
import NotificationsCard from './NotificationsCard';
import JobPrefrences from './JobPrefrences';
import AccountCard from './AccountCard';
import CustomButton from '../../common/CustomButton';
import LogoutIcon from '../../../assets/svg/Profile/LogoutIcon';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import { correctSize } from '../../../utils';
import { SlideLeftFade } from '../../Animation';
import { useDispatch } from 'react-redux';
import { logout } from '../../../redux/reducers/userSlice';
import {
  completeOnboarding,
  resetOnboarding,
} from '../../../redux/reducers/onboardingSlice';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NavProp } from '../../../navigation/navigationTypes';
import { stackRoutes } from '../../../navigation/screenIds';
import AppText from '../../common/AppText';
import { ActionSheetRef } from 'react-native-actions-sheet';
import EditActionSheet from '../EditProfile/EditActionSheet';
import {
  useGetSettingsQuery,
  useToggleSettingMutation,
} from '../../../services/profileAPI';
import { useSendDeleteAccountOtpMutation } from '../../../services/authApi';
import { resetAllApis } from '../../../services/apiReset';
import { resetApplyJobProgress } from '../../../redux/reducers/applyJobProgressSlice';
import { clearMessage } from '../../../redux/reducers/messageSlice';
import { useProfile } from '../../../hooks/useProfile';
import DeleteAccountSheet from './DeleteAccountSheet';
import { clearProfile } from '../../../redux/reducers/profileSlice';
import { persistor } from '../../../redux/stores/store';

const STAGGER = 150;
const SettingsTab = () => {
  const { data: settings, isLoading } = useGetSettingsQuery(undefined);
  const [toggleSetting] = useToggleSettingMutation();
  const [sendDeleteOtp, { isLoading: isSendingDeleteOtp }] =
    useSendDeleteAccountOtpMutation();
  const { profile } = useProfile();

  const sheetRef = useRef<ActionSheetRef>(null);
  const deleteSheetRef = useRef<ActionSheetRef>(null);
  const navigation = useNavigation<NavProp>();
  
  const dispatch = useDispatch();
  async function signOut() {
    dispatch(logout());
    dispatch(clearProfile())
    dispatch(resetOnboarding());
    dispatch(completeOnboarding(false));
    dispatch(resetApplyJobProgress())
    dispatch(clearMessage())
    resetAllApis(dispatch)
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: stackRoutes.WelcomeScreen }],
      }),
    );
  }
  function handleEdit() {
    sheetRef.current?.show();
  }
  function handleDeleteAccount() {
    const email = profile?.email;
    if (!email) {
      Alert.alert(
        'Unable to delete account',
        'Could not load your account email. Please try again in a moment.',
      );
      return;
    }
    Alert.alert(
      'Delete Account',
      'We will email you a 4-digit code to confirm. This will permanently delete your Castly account and all your data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Continue',
          style: 'destructive',
          onPress: async () => {
            try {
              await sendDeleteOtp({ email }).unwrap();
              deleteSheetRef.current?.show();
            } catch (e: any) {
              Alert.alert(
                'Unable to send code',
                e?.data?.message ?? 'Something went wrong. Please try again.',
              );
            }
          },
        },
      ],
    );
  }
  if (isLoading || !settings) return <ActivityIndicator />;
  return (
    <View>
      <EditActionSheet actionSheetRef={sheetRef} />
      {profile?.email ? (
        <DeleteAccountSheet
          actionSheetRef={deleteSheetRef}
          email={profile.email}
          onDeleted={signOut}
        />
      ) : null}
      <SlideLeftFade delay={STAGGER * 1}>
        <NotificationsCard
          initialValues={settings.notificationPreferences}
          onToggle={(key, value) =>
            toggleSetting({ notificationPreferences: { [key]: value } }) 
          }
        />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <JobPrefrences
          initialValues={settings.jobPreferences}
          onToggle={(key, value) =>
            toggleSetting({ jobPreferences: { [key]: value } })
          }
        />
      </SlideLeftFade>
      <SlideLeftFade delay={STAGGER * 3}>
        <AccountCard onEdit={handleEdit} />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 4}>
        <CustomButton
          icon={<LogoutIcon />}
          title="Sign Out"
          style={styles.logoutBtn}
          textStyle={styles.logoutBtnText}
          onPress={signOut}
        />

        <CustomButton
          title="Delete Account"
          style={styles.deleteBtn}
          textStyle={styles.deleteBtnText}
          onPress={handleDeleteAccount}
          loading={isSendingDeleteOtp}
          disabled={isSendingDeleteOtp}
        />

        {/* <AppText style={styles.footerText}>Castly Talent v2.4.1</AppText> */}
      </SlideLeftFade>
    </View>
  );
};

export default SettingsTab;
const styles = StyleSheet.create({
  logoutBtn: {
    backgroundColor: colors.light_red,
  },
  logoutBtnText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.red_3,
  },
  deleteBtn: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.red_3,
    marginTop: correctSize(12),
  },
  deleteBtnText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.red_3,
  },
  footerText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    textAlign: 'center',
    marginTop: correctSize(16),
  },
});
