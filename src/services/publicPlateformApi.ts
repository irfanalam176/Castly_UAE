import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseQuery';
import { ROUTES } from './routes';

export const publicPlateformApi = createApi({
  reducerPath: 'publicPlateformApi',
  baseQuery: baseQueryWithReauth,
  endpoints: builder => ({

    announcement: builder.query({
      query: () => ({
        url: ROUTES.announcement,
        method: 'GET',
      }),
    }),

    config: builder.query({
      query: () => ({
        url: ROUTES.config,
        method: 'GET',
      }),
    }),


  }),
});

export const { useAnnouncementQuery,useConfigQuery } = publicPlateformApi;
