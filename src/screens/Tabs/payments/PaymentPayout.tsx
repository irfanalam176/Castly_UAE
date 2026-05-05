import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { correctSize } from '../../../utils';
import LinkedBankAccount from '../../../components/payments/LinkedBankAccount';
import PayoutPreferences from '../../../components/payments/PayoutPreferences';
import TaxVat from '../../../components/payments/TaxVat';
import { SlideLeftFade } from '../../../components/Animation';
import { ActionSheetRef } from 'react-native-actions-sheet';
import ChangeBankAccountSheet from '../../../components/payments/actionSheets/ChangeBankAccountSheet';
import AddAnotherAccountSheet from '../../../components/payments/actionSheets/AddAnotherAccountSheet';
import { useGetPaymentPayoutQuery, useGetUaeBanksQuery } from '../../../services/paymentApi';

interface PaymentPayoutProps {
  refreshKey?: number; 
}
const PaymentPayout = ({refreshKey}:PaymentPayoutProps) => {
  const changeSheetRef = useRef<ActionSheetRef>(null);
  const addsheetRef = useRef<ActionSheetRef>(null);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);
  const STAGGER = 150;
  const {
    data: payoutData,
    isLoading,
    refetch,
  } = useGetPaymentPayoutQuery(undefined);
  const{data:banksData,refetch:banksRefetch} = useGetUaeBanksQuery(undefined)
  useEffect(() => {
     if (refreshKey === 0) return;
      refetch();
  }, [refreshKey,banksRefetch]);
  return (
    <View style={styles.body}>
      <ChangeBankAccountSheet
        sheetRef={changeSheetRef}
        onSuccess={refetch}
        id={selectedAccount?.id}
        banks={banksData?.banks}
      />
      <AddAnotherAccountSheet addsheetRef={addsheetRef} onSuccess={refetch} banks={banksData?.banks}/>
 
      <SlideLeftFade delay={STAGGER * 1}>
        <LinkedBankAccount
          isLoading={isLoading}
          accounts={payoutData?.linkedBankAccounts}
          onChange={(account: any) => {
            setSelectedAccount(account);
            changeSheetRef.current?.show();
          }}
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
