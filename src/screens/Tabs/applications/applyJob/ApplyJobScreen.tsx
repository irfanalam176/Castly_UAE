import { View, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../../../../components/layout/ScreenWrapper';
import { colors } from '../../../../utils/colors';
import ApplyJobHeader from '../../../../components/applications/applyJob/ApplyJobHeader';
import FooterStep from '../../../../components/applications/applyJob/FooterStep';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import ConfirmProfile from './ConfirmProfile';
import { correctSize } from '../../../../utils';
import Availability from './Availability';
import Portfolio from './Portfolio';
import Message from './Message';

const ApplyJobScreen = () => {
  const STEPS = [
    { title: 'Profile' },
    { title: 'Availability' },
    { title: 'Portfolio' },
    { title: 'Message' },
    { title: 'Review' },
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const renderStep = (step: number) => {
    switch (step) {
      case 0:
        return <ConfirmProfile />;
      case 1:
         return <Availability/>  
      case 2:
         return <Portfolio/>
      case 3:
         return <Message/>
      default:
        return null;
    }
  };

  const handleNext = () => {
    setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
  };

  const handleBack = () => {
    setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <ScreenWrapper backgroundColor={colors.lightBlue_5}>
      <ApplyJobHeader 
        title={STEPS[currentStep].title} 
        step={currentStep+1}
        onBack={handleBack} 
      />

      <KeyboardAwareScrollView contentContainerStyle={styles.body}>
        {renderStep(currentStep)}
      </KeyboardAwareScrollView>

      <FooterStep 
        totalSteps={STEPS.length} 
        currentStep={currentStep} 
        onPress={handleNext} 
      />
    </ScreenWrapper>
  );
};

export default ApplyJobScreen;

const styles = StyleSheet.create({
  body: {
    flexGrow: 1,
    padding: correctSize(16),
    paddingBottom: correctSize(50), 
  },
});