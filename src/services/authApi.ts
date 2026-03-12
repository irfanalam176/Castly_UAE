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
    refreshToken: builder.mutation({
      query: (payload) => ({
        url: ROUTES.refresh_token,
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const { useLoginUserMutation, useRefreshTokenMutation } = authApi;