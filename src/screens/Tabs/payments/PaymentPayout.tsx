import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../../utils';
import LinkedBankAccount from '../../../components/payments/LinkedBankAccount';
import PayoutPreferences from '../../../components/payments/PayoutPreferences';
import TaxVat from '../../../components/payments/TaxVat';
import { SlideLeftFade } from '../../../components/Animation';

const PaymentPayout = () => {
  const STAGGER = 150;
  return (
    <View style={styles.body}>
      <SlideLeftFade delay={STAGGER * 1}>
        <LinkedBankAccount />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <PayoutPreferences />
      </SlideLeftFade>
      <SlideLeftFade delay={STAGGER * 3}>
        <TaxVat onDownload={() => console.log('Download tax invoices')} />
      </SlideLeftFade>
    </View>
  );
};

export default PaymentPayout;
const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(16),
  },
});
