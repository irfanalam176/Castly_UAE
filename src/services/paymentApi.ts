import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: baseQueryWithReauth,

  endpoints: builder => ({
    getWallet: builder.query({
      query: () => ({
        url: ROUTES.talent_wallet,
      }),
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
  }),
});

export const {
  useGetWalletQuery,
  useGetMontlyEarningQuery,
  useGetPaymentHistoryQuery,
  useGetPaymentEscrowQuery,
  useGetPaymentPayoutQuery,
} = paymentApi;
