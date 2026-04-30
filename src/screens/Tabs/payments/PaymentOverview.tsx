import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { correctSize } from '../../../utils';
import PaymentInfoCard from '../../../components/payments/PaymentInfoCard';
import ColumnChart from '../../../components/payments/ColumnChart';
import LatestPayoutCard from '../../../components/payments/LatestPayoutCard';
import { SlideLeftFade } from '../../../components/Animation';
import { useGetMontlyEarningQuery, useGetWalletQuery } from '../../../services/paymentApi';

interface PaymentOverviewProps {
  refreshKey?: number; // Optional prop to trigger refresh
}
const PaymentOverview = ({refreshKey}:PaymentOverviewProps) => {

  const {data:chartData , refetch:refetchChart} = useGetMontlyEarningQuery(undefined)
  const { data: walletData, refetch:refetchWallet } = useGetWalletQuery(undefined);
  const STAGGER  = 150

  useEffect(() => {
    if (refreshKey === 0) return;
      refetchChart();
      refetchWallet();
    
  }, [refreshKey]);

  return (
    <View style={styles.body}>
  
       <ColumnChart item={chartData}/>


      {/* <SlideLeftFade delay={STAGGER * 1}>
        <View style={styles.infoRow}>
        {items.map(item => (
          <PaymentInfoCard
            bgColor={item.color}
            icon={item.icon}
            lable={item.label}
            title={item.title}
            key={item.id}
          />
        ))}
      </View>
      </SlideLeftFade> */}

     <SlideLeftFade delay={STAGGER * 2}>
       <LatestPayoutCard
        item={walletData?.recentPayments}
      />
     </SlideLeftFade>
    </View>
  );
};

export default PaymentOverview;
const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(16),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: correctSize(10),
  },
});
