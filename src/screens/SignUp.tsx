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
import { useSelector } from 'react-redux';
import { RootState } from '../redux/stores/store';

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
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = STEPS.length;
  const o = useSelector((state: RootState) => state.onboarding);

  const isStepValid = (): boolean => {
    switch (currentStep) {
      case 1:
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{7,15}$/;
        return (
          o.fullName.trim().length >= 2 &&
          emailRegex.test(o.email.trim()) &&
          phoneRegex.test(o.phone.trim()) &&
          o.password.length >= 8 &&
          /[A-Z]/.test(o.password) &&
          /[0-9]/.test(o.password)
        );
      case 2:
        return o.talentId !== null;
      case 3:
        return (
          o.location.trim().length > 0 &&
          o.bio.trim().length > 0 &&
          o.specialty !== null
        );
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
          o.availableDays.length > 0 &&
          o.shootDuration !== null &&
          o.noticeRequired !== null
        );
      case 6:
        return o.profileUri !== null && o.portfolioImages.length > 0;
      case 7:
        return o.idVerified && o.termsAgreed;
      default:
        return true;
    }
  };

  const handleContinue = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      navigation.navigate(stackRoutes.StartBrowsing);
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
              disabled={!isStepValid()}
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
