import { View, Text, StyleSheet } from 'react-native';
import React, { useRef } from 'react';
import { correctSize } from '../../../utils';
import LinkedBankAccount from '../../../components/payments/LinkedBankAccount';
import PayoutPreferences from '../../../components/payments/PayoutPreferences';
import TaxVat from '../../../components/payments/TaxVat';
import { SlideLeftFade } from '../../../components/Animation';
import { ActionSheetRef } from 'react-native-actions-sheet';
import ChangeBankAccountSheet from '../../../components/payments/actionSheets/ChangeBankAccountSheet';
import AddAnotherAccountSheet from '../../../components/payments/actionSheets/AddAnotherAccountSheet';
import { useGetPaymentPayoutQuery } from '../../../services/paymentApi';

const PaymentPayout = () => {
  const changeSheetRef = useRef<ActionSheetRef>(null);
  const addsheetRef = useRef<ActionSheetRef>(null);
  const STAGGER = 150;
  const { data: payoutData, isLoading } = useGetPaymentPayoutQuery(undefined);
  
  return (
    <View style={styles.body}>
      <ChangeBankAccountSheet sheetRef={changeSheetRef} />
      <AddAnotherAccountSheet addsheetRef={addsheetRef} />

      <SlideLeftFade delay={STAGGER * 1}>
        <LinkedBankAccount
          accounts={payoutData?.linkedBankAccounts}
          onChange={() => changeSheetRef.current?.show()}
          onAddAccount={() => addsheetRef.current?.show()}
        />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <PayoutPreferences
          payoutTrigger={payoutData?.payoutPreferences?.payoutTrigger}
          releaseTimeline={payoutData?.payoutPreferences?.releaseTimeline}
          currency={payoutData?.payoutPreferences?.currency}
          taxInvoice={payoutData?.payoutPreferences?.taxInvoice}
        />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 3}>
        <TaxVat
          title={payoutData?.taxAndVat?.title}
          description={payoutData?.taxAndVat?.description}
          onDownload={() => console.log('Download tax invoices')}
        />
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
