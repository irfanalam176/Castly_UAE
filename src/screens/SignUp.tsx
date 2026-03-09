import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import Header from '../components/onboarding/Header';
import CreateAccount from '../components/onboarding/CreateAccount';
import { correctSize } from '../utils';
import CustomButton from '../components/comman/CustomButton';
import { Fonts } from '../assets/fonts';
import { colors } from '../utils/colors';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import Talent from '../components/onboarding/Talent';

const STEPS = [
  { title: 'Create Account' },
  { title: 'Talent' },
  { title: 'Story' },
  { title: 'Measurements' },
  { title: 'Availability' },
  { title: 'Work' },
  { title: 'Verification' },
]


const StepThree = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>Your Story</Text>
  </View>
)

const StepFour = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>Your Measurements</Text>
  </View>
)

const StepFive = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>Availability</Text>
  </View>
)

const StepSix = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>Work</Text>
  </View>
)

const StepSeven = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>Verification</Text>
  </View>
)

const renderStep = (step: number) => {
  switch (step) {
    case 1: return <CreateAccount />
    case 2: return <Talent/>
    case 3: return <StepThree />
    case 4: return <StepFour />
    case 5: return <StepFive />
    case 6: return <StepSix />
    case 7: return <StepSeven />
    default: return null
  }
}

const SignUp = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = STEPS.length

  const handleContinue = () => {
    if (currentStep < totalSteps) setCurrentStep(prev => prev + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1)  
  }

  return (
    <ScreenWrapper>
      <Header
        step={currentStep}
        title={"Create Account"}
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
          <View style={styles.body}>
            {renderStep(currentStep)}
          </View>

          <View style={styles.footer}>
            <CustomButton
              title={currentStep === totalSteps ? 'Submit' : 'Continue'}
              arrow={currentStep < totalSteps}
              onPress={handleContinue}
            />
            <TouchableOpacity onPress={handleContinue}>
              <Text style={styles.skipText}>Skip for now →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  body: {
    padding: correctSize(20),
  },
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
  },
  placeholderContainer: {
    flex: 1,
    paddingTop: correctSize(12),
  },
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