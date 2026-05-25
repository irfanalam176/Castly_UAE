import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import React, { useRef, useState, useCallback } from 'react';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import PaymentsHero from '../../../components/payments/PaymentsHero';
import { colors } from '../../../utils/colors';
import PaymentFilter from '../../../components/payments/PaymentFilter';
import { correctSize } from '../../../utils';
import PaymentOverview from './PaymentOverview';
import PaymentEscrow from './PaymentEscrow';
import PaymentHistory from './PaymentHistory';
import PaymentPayout from './PaymentPayout';
import PaymentSettings from '../../../components/payments/actionSheets/PaymentSettings';
import { ActionSheetRef } from 'react-native-actions-sheet';
import WithdrawSheet from '../../../components/payments/withdraw/WithdrawSheet';
import { useGetWalletQuery } from '../../../services/paymentApi';
import Toast from 'react-native-toast-message';

const filters = ['Overview', 'Escrow', 'History', 'Payout'];

const renderContent = (selectedFilter: string, refreshKey: number) => {
  switch (selectedFilter) {
    case 'Overview':
      return <PaymentOverview refreshKey={refreshKey} />;
    case 'Escrow':
      return <PaymentEscrow refreshKey={refreshKey} />;
    case 'History':
      return <PaymentHistory refreshKey={refreshKey} />;
    case 'Payout':
      return <PaymentPayout refreshKey={refreshKey} />;
    default:
      return null;
  }
};

const Payments = () => {
  const [selectedFilter, setSelectedFilter] = useState('Overview');
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const settingModalRef = useRef<ActionSheetRef>(null);
  const withdrawRef = useRef<ActionSheetRef>(null);

  const { data: walletData, refetch: refetchWallet } = useGetWalletQuery(undefined);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetchWallet();
    setRefreshKey(prev => prev + 1);
    setRefreshing(false);
  }, [refetchWallet]);

  function handleSettingPress() {
    settingModalRef.current?.show();
  }
  function handleWithdarw() {
    if (walletData?.availableBalance === 0) {
      Toast.show({
        type: 'info',
        text1: 'You have insufficient balance to withdraw',
      });
      return;
    }
    withdrawRef.current?.show();
  }

  return (
    <ScreenWrapper backgroundColor={colors.lightBlue_5}>
      <PaymentSettings settingModalRef={settingModalRef} />
      <WithdrawSheet sheetRef={withdrawRef} />
      <ScrollView
        contentContainerStyle={styles.body}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            progressBackgroundColor={colors.darkgray_1}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        <PaymentsHero
          onSettingPress={handleSettingPress}
          onWithdrawPress={handleWithdarw}
          item={walletData}
        />

        <View style={styles.filters}>
          {filters.map(filter => (
            <PaymentFilter
              key={filter}
              label={filter}
              selected={selectedFilter === filter}
              onPress={() => setSelectedFilter(filter)}
            />
          ))}
        </View>

        {renderContent(selectedFilter, refreshKey)}
      </ScrollView>
    </ScreenWrapper>
  );
};

export default Payments;

const styles = StyleSheet.create({
  body: {
    paddingBottom: correctSize(30),
  },
  filters: {
    marginBottom: correctSize(16),
    backgroundColor: colors.white,
    flex: 1,
    paddingVertical: correctSize(10),
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(6),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
    paddingHorizontal: correctSize(16),
  },
});