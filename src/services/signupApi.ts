import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';

export const signupApi = createApi({
  reducerPath: 'signupApi',
  baseQuery: fetchBaseQuery({ baseUrl: ROUTES.BASE_URL }),
  endpoints: builder => ({
    signUp: builder.mutation({
      query: payload => ({
        url: ROUTES.Sign_up,
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const { useSignUpMutation } = signupApi;