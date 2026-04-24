import Toast from 'react-native-toast-message';

const showError = (message: string) =>
  Toast.show({ type: 'error', text1: 'Error', text2: message });

export const validateConfirmProfile = (confirmProfile: any): boolean => {
  if (!confirmProfile.avatarUrl?.trim()) {
    showError('Please upload a profile photo.');
    return false;
  }

  if (!confirmProfile.fullName?.trim()) {
    showError('Full name is required.');
    return false;
  }

  if (!confirmProfile.handle?.trim()) {
    showError('Handle is required.');
    return false;
  }

  if (!confirmProfile.location?.trim()) {
    showError('Location is required.');
    return false;
  }

  if (!confirmProfile.bio?.trim()) {
    showError('Bio is required.');
    return false;
  }

  if (!confirmProfile.email?.trim()) {
    showError('Email is required.');
    return false;
  }

  if (!confirmProfile.phoneNumber?.trim()) {
    showError('Phone number is required.');
    return false;
  }

  return true;
};