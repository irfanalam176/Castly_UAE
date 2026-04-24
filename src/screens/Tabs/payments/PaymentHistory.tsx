import { View, StyleSheet, ActivityIndicator } from 'react-native';
import React, { useEffect } from 'react';
import { correctSize } from '../../../utils';
import PaymentHistoryCard from '../../../components/payments/PaymentHistoryCard';
import HistoryInfoCard from '../../../components/payments/HistoryInfoCard';
import { SlideLeftFade } from '../../../components/Animation';
import { useGetPaymentHistoryQuery } from '../../../services/paymentApi';
import { colors } from '../../../utils/colors';

interface PaymentHistoryProps {
  refreshKey?: number; 
}
const PaymentHistory = ({refreshKey}:PaymentHistoryProps) => {
  const { data: historyData, isLoading,refetch:refetchHistory } = useGetPaymentHistoryQuery(undefined);
  const STAGGER = 150;

  const payments = (historyData ?? []).map((tx:any) => {
    const grossAmount = tx.metadata?.grossAmount ?? tx.amountAed;
    const netPay =
      tx.metadata?.netAmount ?? tx.metadata?.talentNetPay ?? tx.amountAed;
    const fee = grossAmount - netPay;

    return {
      id: tx.id,
      jobTitle: tx.metadata?.jobTitle ?? 'Job Payment',
      paidDate: tx.createdAt,
      netPay,
      fee,
      type: tx.type as 'ESCROW_RELEASE' | 'ESCROW_DEPOSIT',
    };
  });

  const total = payments
    .filter((p:any) => p.type === 'ESCROW_RELEASE')
    .reduce((sum:any, p:any) => sum + p.netPay, 0);
 

    useEffect(() => {
     if (refreshKey === 0) return;
        refetchHistory();
      
    }, [refreshKey]);

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={colors.green_5} />
      </View>
    );
  }

  return (
    <View style={styles.body}>
      <SlideLeftFade delay={STAGGER * 1}>
        <PaymentHistoryCard total={total} payments={payments} />
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
        <HistoryInfoCard />
      </SlideLeftFade>
    </View>
  );
};

export default PaymentHistory;

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(16),
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: correctSize(40),
  },
});
