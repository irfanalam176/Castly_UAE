import { Platform, Alert } from 'react-native';
import {
  PERMISSIONS,
  RESULTS,
  request,
  requestMultiple,
  check,
  checkMultiple,
  openSettings,
} from 'react-native-permissions';

// ─── Helper ───────────────────────────────────────────────────────────────────

const showSettingsAlert = (permissionName: string) => {
  Alert.alert(
    `${permissionName} Permission Required`,
    `Please enable ${permissionName} permission in Settings to continue.`,
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open Settings', onPress: () => openSettings() },
    ],
  );
};

// ─── Camera ───────────────────────────────────────────────────────────────────

export const requestCameraPermission = async (): Promise<boolean> => {
  const permission = Platform.select({
    ios: PERMISSIONS.IOS.CAMERA,
    android: PERMISSIONS.ANDROID.CAMERA,
  });

  if (!permission) return false;

  const currentStatus = await check(permission);

  if (currentStatus === RESULTS.GRANTED) return true;

  // Only block on BLOCKED — show Settings alert
  if (currentStatus === RESULTS.BLOCKED) {
    showSettingsAlert('Camera');
    return false;
  }

  // UNDETERMINED or DENIED — show system dialog
  const result = await request(permission);
  if (result === RESULTS.GRANTED) return true;

  // After requesting, if still denied/blocked → Settings
  if (result === RESULTS.BLOCKED) {
    showSettingsAlert('Camera');
  }

  return false;
};

// ─── Microphone ───────────────────────────────────────────────────────────────

export const requestMicrophonePermission = async (): Promise<boolean> => {
  const permission = Platform.select({
    ios: PERMISSIONS.IOS.MICROPHONE,
    android: PERMISSIONS.ANDROID.RECORD_AUDIO,
  });

  if (!permission) return false;

  const currentStatus = await check(permission);

  if (currentStatus === RESULTS.GRANTED) return true;

  if (currentStatus === RESULTS.BLOCKED) {
    showSettingsAlert('Microphone');
    return false;
  }

  const result = await request(permission);
  if (result === RESULTS.GRANTED) return true;

  if (result === RESULTS.BLOCKED) {
    showSettingsAlert('Microphone');
  }

  return false;
};

// ─── Photo Library ────────────────────────────────────────────────────────────

export const requestPhotoLibraryPermission = async (): Promise<boolean> => {
  // Android 13+ uses the system photo picker — no permission needed
  if (Platform.OS === 'android' && Number(Platform.Version) >= 33) {
    return true;
  }

  const permission = Platform.select({
    ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
    android: PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
  });

  if (!permission) return false;

  const currentStatus = await check(permission);

  if (currentStatus === RESULTS.GRANTED || currentStatus === RESULTS.LIMITED) return true;

  if (currentStatus === RESULTS.BLOCKED) {
    showSettingsAlert('Photo Library');
    return false;
  }

  const result = await request(permission);
  if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) return true;

  if (result === RESULTS.BLOCKED) {
    showSettingsAlert('Photo Library');
  }

  return false;
};

// ─── Camera + Microphone ──────────────────────────────────────────────────────

export const requestCameraAndMicPermission = async (): Promise<boolean> => {
  const permissions = Platform.select({
    ios: [PERMISSIONS.IOS.CAMERA, PERMISSIONS.IOS.MICROPHONE],
    android: [PERMISSIONS.ANDROID.CAMERA, PERMISSIONS.ANDROID.RECORD_AUDIO],
  });

  if (!permissions) return false;

  const currentStatuses = await checkMultiple(permissions);

  const allGranted = Object.values(currentStatuses).every(r => r === RESULTS.GRANTED);
  if (allGranted) return true;

  // Only skip dialog if BLOCKED
  const anyBlocked = Object.values(currentStatuses).some(r => r === RESULTS.BLOCKED);
  if (anyBlocked) {
    showSettingsAlert('Camera and Microphone');
    return false;
  }

  // UNDETERMINED or DENIED — ask once
  const results = await requestMultiple(permissions);
  const allNowGranted = Object.values(results).every(r => r === RESULTS.GRANTED);
  if (allNowGranted) return true;

  const anyNowBlocked = Object.values(results).some(r => r === RESULTS.BLOCKED);
  if (anyNowBlocked) {
    showSettingsAlert('Camera and Microphone');
  }

  return false;
};