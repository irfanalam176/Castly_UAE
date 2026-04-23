export type Step = 'amount' | 'account' | 'confirm' | 'success';

export type BankAccount = {
  id: string;
  accountHolderName: string;
  iban: string;
  bankName: string;
  swiftCode: string;
  isPrimary: boolean;
  isVerified: boolean;
};

export type WithdrawalPayload = {
  amount: number;
  iban: string;
  bankName: string;
  accountHolderName: string;
  bankAccountId: string;
};