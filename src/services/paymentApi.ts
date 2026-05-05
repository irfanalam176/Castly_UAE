import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Wallet'],
  endpoints: builder => ({
    getWallet: builder.query({
      query: () => ({
        url: ROUTES.talent_wallet,
      }),
      providesTags: ['Wallet'],
    }),

    getMontlyEarning: builder.query({
      query: () => ({
        url: ROUTES.talent_monthly_earnings,
      }),
    }),

    getPaymentHistory: builder.query({
      query: () => ({
        url: ROUTES.talent_payment_history,
      }),
    }),

    getPaymentEscrow: builder.query({
      query: () => ({
        url: ROUTES.talent_escrow,
      }),
    }),
    getPaymentPayout: builder.query({
      query: () => ({
        url: ROUTES.talent_payout,
      }),
    }),
    getUaeBanks: builder.query({
      query: () => ({
        url: ROUTES.uae_banks,
      }),
    }),
    withdrawAmmount: builder.mutation({
      query: payload => ({
        url: ROUTES.talent_withdraw,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Wallet'],
    }),
    addBank: builder.mutation({
      query: payload => ({
        url: ROUTES.talent_bank_accounts,
        method: 'POST',
        body: payload,
      }),
    }),
    changeBank: builder.mutation({
      query: ({ payload, id }) => ({
        url: `${ROUTES.talent_bank_accounts}/${id}`,
        method: 'PATCH',
        body: payload,
      }),
    }),
  }),
});

export const {
  useGetWalletQuery,
  useGetMontlyEarningQuery,
  useGetPaymentHistoryQuery,
  useGetPaymentEscrowQuery,
  useGetPaymentPayoutQuery,
  useWithdrawAmmountMutation,
  useAddBankMutation,
  useChangeBankMutation,
  useGetUaeBanksQuery,
} = paymentApi;
