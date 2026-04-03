import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: ROUTES.BASE_URL }),
  endpoints: builder => ({
    loginUser: builder.mutation({
      query: payload => ({
        url: ROUTES.Login,
        method: 'POST',
        body: payload,
      }),
    }),

    emailverification: builder.mutation({
      query: payload => ({
        url: ROUTES.resend_verification,
        method: 'POST',
        body: payload,
      }),
    }),

    sendOtp: builder.mutation({
      query: payload => ({
        url: ROUTES.send_otp,
        method: 'POST',
        body: payload,
      }),
    }),

    verifyOtp: builder.mutation({
      query: payload => ({
        url: ROUTES.verify_otp,
        method: 'POST',
        body: payload,
      }),
    }),

    resendVerification: builder.mutation({
      query: payload => ({
        url: ROUTES.resend_verification,
        method: 'POST',
        body: payload,
      }),
    }),

    resetPassword: builder.mutation({
      query: payload => ({
        url: ROUTES.reset_password,
        method: 'POST',
        body: payload,
      }),
    }),

    refreshToken: builder.mutation({
      query: payload => ({
        url: ROUTES.refresh_token,
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRefreshTokenMutation,
  useEmailverificationMutation,
  useResetPasswordMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useResendVerificationMutation
} = authApi;
