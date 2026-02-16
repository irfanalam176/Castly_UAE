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
    registerUser: builder.mutation({
      query: payload => ({
        url: ROUTES.Sign_up,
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
    verifyEmail: builder.mutation({
      query: payload => ({
        url: ROUTES.forgot_password,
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

    googleSignin: builder.mutation({
      query: payload => ({
        url: ROUTES.googleSingin,
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useVerifyEmailMutation,
  useResetPasswordMutation,
  useGoogleSigninMutation,
  useVerifyOtpMutation,
} = authApi;
