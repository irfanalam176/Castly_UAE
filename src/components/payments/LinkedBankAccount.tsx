import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import CreditCardIcon from '../../assets/svg/payments/CreditCardIcon';
import AppText from '../common/AppText';

interface LinkedBankAccountProps {
  accounts?: any[];
   onChange?: (account: any) => void; 
  onAddAccount?: () => void;
  isLoading?: boolean;
}

const LinkedBankAccount = ({
  accounts = [],
  onChange,
  onAddAccount,
  isLoading
}: LinkedBankAccountProps) => {
  return (
    <View style={styles.container}>
      {isLoading && <ActivityIndicator color={colors.primary} size={"small"}/>}
      <AppText style={styles.heading}>Linked Bank Account</AppText>
      <View style={styles.divider} />

      {accounts.map((account, index) => (
        <View key={account.id ?? index}>
          <View style={styles.accountRow}>
            <View style={styles.bankIconBox}>
              <CreditCardIcon />
            </View>
            <View style={styles.accountInfo}>
              <View style={styles.nameRow}>
                <AppText style={styles.bankName}>{account.bankName}</AppText>
                {account.isDefault && (
                  <View style={styles.defaultBadge}>
                    <AppText style={styles.defaultText}>DEFAULT</AppText>
                  </View>
                )}
              </View>
              <AppText style={styles.iban}>IBAN: {account.ibanMasked}</AppText>
              <AppText style={styles.added}>
                Added{' '}
                {new Date(account.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </AppText>
            </View>
            <TouchableOpacity onPress={() => onChange?.(account)}>
              <AppText style={styles.changeText}>Change</AppText>
            </TouchableOpacity>
          </View>
          {index < accounts.length - 1 && <View style={styles.divider} />}
        </View>
      ))}

      <View style={styles.divider} />
      <TouchableOpacity style={styles.addRow} onPress={onAddAccount}>
        <AppText style={styles.addText}>+ Add Another Account</AppText>
      </TouchableOpacity>
    </View>
  );
};

export default LinkedBankAccount;
const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    borderWidth: 1,
    borderColor: colors.white_1,
    overflow: 'hidden',
    marginBottom: correctSize(16),
  },
  heading: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    paddingHorizontal: correctSize(16),
    paddingTop: correctSize(16),
    paddingBottom: correctSize(12),
  },
  divider: {
    height: 1,
    backgroundColor: colors.white_1,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    padding: correctSize(16),
  },
  bankIconBox: {
    width: correctSize(44),
    height: correctSize(44),
    borderRadius: correctSize(10),
    backgroundColor: colors.lightBlue_2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankIcon: {
    fontSize: 16,
  },
  accountInfo: {
    flex: 1,
    gap: correctSize(3),
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    flexWrap: 'wrap',
  },
  bankName: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    textTransform:"uppercase"
  },
  defaultBadge: {
    backgroundColor: colors.primary,
    borderRadius: 4,
    paddingHorizontal: correctSize(6),
    paddingVertical: correctSize(2),
  },
  defaultText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    letterSpacing: 0.5,
  },
  iban: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  added: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  changeText: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.blue_7,
  },
  addRow: {
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(14),
    alignItems: 'center',
  },
  addText: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
});
