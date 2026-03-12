import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import Header from '../components/onboarding/Header';
import CreateAccount from './onboarding/CreateAccount';
import { correctSize } from '../utils';
import CustomButton from '../components/common/CustomButton';
import { Fonts } from '../assets/fonts';
import { colors } from '../utils/colors';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import Talent from './onboarding/Talent';
import YourStory from './onboarding/YourStory';
import Measurements from './onboarding/Measurements';
import Availability from './onboarding/Availability';
import Portfolio from './onboarding/Portfolio';
import { useNavigation } from '@react-navigation/native';
import Verify from './onboarding/Verify';
import { NavProp } from '../navigation/navigationTypes';
import { stackRoutes } from '../navigation/screenIds';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/stores/store';

import Toast from 'react-native-toast-message';
import { useSignUpMutation } from '../services/signupApi';
import { setAccessToken } from '../redux/reducers/userSlice';

const STEPS = [
  { title: 'Your Info' },
  { title: 'Category' },
  { title: 'Your Story' },
  { title: 'Measurements' },
  { title: 'Availability' },
  { title: 'Portfolio' },
  { title: 'Verify' },
];

const renderStep = (step: number) => {
  switch (step) {
    case 1:
      return <CreateAccount />;
    case 2:
      return <Talent />;
    case 3:
      return <YourStory />;
    case 4:
      return <Measurements />;
    case 5:
      return <Availability />;
    case 6:
      return <Portfolio />;
    case 7:
      return <Verify />;
    default:
      return null;
  }
};

const SignUp = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useDispatch();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = STEPS.length;
  const o = useSelector((state: RootState) => state.onboarding);
  const [signUp, { isLoading }] = useSignUpMutation();

  const isStepValid = (): boolean => {
    switch (currentStep) {
      case 1:
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{7,15}$/;
        return (
          o.fullName.trim().length >= 2 &&
          emailRegex.test(o.email.trim()) &&
          phoneRegex.test(o.phoneNumber.trim()) &&
          o.password.length >= 8 &&
          /[A-Z]/.test(o.password) &&
          /[0-9]/.test(o.password)
        );
      case 2:
        return o.talent !== null;
      case 3:
        return o.location.trim().length > 0 && o.bio.trim().length > 0;
      case 4:
        return (
          o.height.trim().length > 0 &&
          o.weight.trim().length > 0 &&
          o.bust.trim().length > 0 &&
          o.waist.trim().length > 0 &&
          o.hips.trim().length > 0 &&
          o.shoeSize.trim().length > 0 &&
          o.clothingSize !== null
        );
      case 5:
        return (
          o.availability.length > 0 &&
          o.shootDurationPreference !== null &&
          o.noticeRequired !== null
        );
      case 6:
        return o.imageUrl !== null && o.portfolioImages.length > 0;
      case 7:
        return o.idVerified && o.termsAgreed;
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        fullName: o.fullName,
        email: o.email,
        phoneNumber: o.phoneNumber,
        phoneNumberPrefix: o.phoneNumberPrefix,
        password: o.password,
        talent: o.talent,
        location: o.location,
        bio: o.bio,
        specialities: o.specialities,
        height: Number(o.height),
        weight: Number(o.weight),
        bust: Number(o.bust),
        waist: Number(o.waist),
        hips: Number(o.hips),
        shoeSize: Number(o.shoeSize),
        clothingSize: o.clothingSize,
        availability: o.availability,
        shootDurationPreference: o.shootDurationPreference,
        noticeRequired: o.noticeRequired,
        imageUrl:
          'https://i.pinimg.com/736x/31/34/fb/3134fbc5536107729e235efb908b05dd.jpg',
        portfolioImages: o.portfolioImages.map(
          (_, i) =>
            `https://i.pinimg.com/736x/31/34/fb/3134fbc5536107729e235efb908b05dd.jpg`,
        ),
      };

      const res = await signUp(payload).unwrap();
      dispatch(setAccessToken(res.tokens.accessToken));

      Toast.show({
        type: 'success',
        text1: 'Welcome to Castly! 🎉',
        text2: 'Your profile has been created successfully.',
      });
      navigation.navigate(stackRoutes.StartBrowsing);
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Sign up failed',
        text2:
          error?.data?.message?.[0] ??
          error?.data?.message ??
          'Something went wrong. Please try again.',
      });
    }
  };

  const handleContinue = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  return (
    <ScreenWrapper>
      <Header
        step={currentStep}
        title={STEPS[currentStep - 1].title}
        onBack={handleBack}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={20}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.body}>{renderStep(currentStep)}</View>

          <View style={styles.footer}>
            <CustomButton
              title={
                currentStep === totalSteps ? 'Create My Profile' : 'Continue'
              }
              arrow={currentStep < totalSteps}
              onPress={handleContinue}
              disabled={!isStepValid() || isLoading}
              loading={isLoading}
            />
            {currentStep !== totalSteps && currentStep !== 1 && (
              <TouchableOpacity onPress={handleContinue}>
                <Text style={styles.skipText}>Skip for now →</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  body: { padding: correctSize(20) },
  skipText: {
    fontFamily: Fonts.Inter_Medium,
    fontSize: 12,
    color: colors.gray_3,
    textAlign: 'center',
    marginTop: correctSize(13),
  },
  footer: {
    paddingVertical: correctSize(16.7),
    paddingHorizontal: correctSize(20),
    borderTopColor: colors.white_1,
    borderTopWidth: 1,
  },
  placeholderContainer: { flex: 1, paddingTop: correctSize(12) },
  placeholderTitle: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 20,
    color: colors.darkgray_1,
    marginBottom: correctSize(8),
  },
  placeholderSubtitle: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 13,
    color: colors.gray_3,
  },
});
