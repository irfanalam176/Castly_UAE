import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import ActionSheet, { ActionSheetRef, ScrollView } from 'react-native-actions-sheet';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import { Step } from './types';
import AmountStep from './AmountStep';
import AccountStep from './AccountStep';
import ConfirmStep from './ConfirmStep';
import SuccessStep from './SuccessStep';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackIcon from '../../../assets/svg/Home/BackIcon';
import { useProfile } from '../../../hooks/useProfile';
import { useWithdrawAmmountMutation } from '../../../services/paymentApi';
import AppText from '../../common/AppText';
import { showToast } from '../../../utils/toast';

type Props = {
  sheetRef: React.RefObject<ActionSheetRef | null>;
};

const STEP_TITLES: Record<Step, string> = {
  amount: 'Withdraw Funds',
  account: 'Select Account',
  confirm: 'Confirm Withdrawal',
  success: '',
};

const StepDots = ({ step }: { step: Step }) => {
  const steps: Step[] = ['amount', 'account', 'confirm', 'success'];
  return (
    <View style={dotStyles.row}>
      {steps.map(s => (
        <View
          key={s}
          style={[dotStyles.dot, step === s && dotStyles.dotActive]}
        />
      ))}
    </View>
  );
};

const dotStyles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  dotActive: { backgroundColor: colors.primary, width: 16, borderRadius: 3 },
});

const WithdrawSheet = ({ sheetRef }: Props) => {
  const insets = useSafeAreaInsets();
  const bottomInset = Platform.OS === 'android' ? correctSize(48) : insets.bottom;

  const { profile } = useProfile();
  const bankAccounts = profile?.bankAccounts ?? [];
  const availableBalance = profile?.wallet?.availableBalance ?? 0;

  const [withdrawAmmount, { isLoading }] = useWithdrawAmmountMutation();

  const [step, setStep] = useState<Step>('amount');
  const [amount, setAmount] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState(
    bankAccounts.find(a => a.isPrimary)?.id ?? bankAccounts[0]?.id ?? '',
  );
  const [transactionId, setTransactionId] = useState('');

  const selectedAccount = bankAccounts.find(a => a.id === selectedAccountId);
  const remainingBalance = availableBalance - Number(amount);

  const handleClose = () => {
    sheetRef.current?.hide();
    setTimeout(() => {
      setStep('amount');
      setAmount('');
      setTransactionId('');
    }, 400);
  };

  const handleBack = () => {
    if (step === 'account') setStep('amount');
    else if (step === 'confirm') setStep('account');
  };

  const handleConfirm = async () => {
    if (!selectedAccount) return;

    const payload = {
      amount: Number(amount),
      iban: selectedAccount.iban,
      bankName: selectedAccount.bankName,
      accountHolderName: selectedAccount.accountHolderName,
      bankAccountId: selectedAccount.id,
    };

    try {
      const response = await withdrawAmmount(payload).unwrap();

      setTransactionId(response?.transactionId ?? '');
      setStep('success');
    } catch (e: any) {
      console.error('Withdrawal failed:', e);
      showToast(
         'error',
        'Withdrawal Failed',
         e?.data?.message || 'An error occurred while processing your withdrawal.',
      )
    }
  };

  const showBack = step === 'account' || step === 'confirm';

  return (
    <ActionSheet
      ref={sheetRef}
      gestureEnabled={false}
      keyboardHandlerEnabled={false}
      containerStyle={[
        styles.sheet,
        { height: correctSize(600) + bottomInset },
      ]}
    >
      <View style={{ zIndex: 99 }}>
        {/* <Toast /> */}
      </View>
      <View style={styles.header}>
        {showBack ? (
          <TouchableOpacity style={styles.sideBtn} onPress={handleBack}>
            <BackIcon color={colors.white} />
          </TouchableOpacity>
        ) : (
          <View style={styles.sideBtn} />
        )}
        {step !== 'success' && (
          <View style={styles.headerCenter}>
            <AppText style={styles.headerTitle}>{STEP_TITLES[step]}</AppText>
            <StepDots step={step} />
          </View>
        )}
        <TouchableOpacity style={styles.sideBtn} onPress={handleClose}>
          <CrossIcon fillColor={colors.white} width={12} height={12} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {step === 'amount' && (
          <AmountStep
            amount={amount}
            setAmount={setAmount}
            onContinue={() => setStep('account')}
          />
        )}
        {step === 'account' && (
          <AccountStep
            amount={amount}
            selectedId={selectedAccountId}
            setSelectedId={setSelectedAccountId}
            onContinue={() => setStep('confirm')}
          />
        )}
        {step === 'confirm' && (
          <ConfirmStep
            amount={amount}
            account={selectedAccount}
            isLoading={isLoading}
            onConfirm={handleConfirm}
          />
        )}
        {step === 'success' && (
          <SuccessStep
            amount={amount}
            account={selectedAccount}
            transactionId={transactionId}
            remainingBalance={remainingBalance}
            onDone={handleClose}
          />
        )}
      </ScrollView>
    </ActionSheet>
  );
};

export default WithdrawSheet;

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.darkgray_1,
    borderTopLeftRadius: correctSize(24),
    borderTopRightRadius: correctSize(24),
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(20),
    paddingVertical: correctSize(16),
  },
  headerCenter: { alignItems: 'center', gap: 4 },
  headerTitle: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.white,
  },
  sideBtn: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});