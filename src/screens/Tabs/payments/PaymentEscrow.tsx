import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import { correctSize } from '../../../utils';
import EscrowInfoCard from '../../../components/payments/EscrowInfoCard';
import ActiveHolds from '../../../components/payments/ActiveHolds';
import DisputeCard from '../../../components/payments/DisputeCard';
import { SlideLeftFade } from '../../../components/Animation';
import { useGetPaymentEscrowQuery } from '../../../services/paymentApi';

interface PaymentEscrowProps {
  refreshKey?: number; 
}
const PaymentEscrow = ({refreshKey}:PaymentEscrowProps) => {
  const { data: escrowData, refetch: refetchEscrow } = useGetPaymentEscrowQuery(undefined);
  const STAGGER = 150;

  useEffect(() => {
    if (refreshKey === 0) return;
    refetchEscrow();
  }, [refreshKey]);
  return (
    <View style={styles.body}>
      <SlideLeftFade delay={STAGGER * 1}>
        <EscrowInfoCard /> 
      </SlideLeftFade>

      <SlideLeftFade delay={STAGGER * 2}>
       {
        escrowData?.items?.map((hold: any, index: number) => (
           <ActiveHolds  holds={hold}/>
        ))
       }
      </SlideLeftFade>
      
      <SlideLeftFade delay={STAGGER * 3}>
        <DisputeCard onOpenDispute={() => console.log('Open dispute')} />
      </SlideLeftFade>
    </View>
  );
};

export default PaymentEscrow;
const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(16),
  },
});
