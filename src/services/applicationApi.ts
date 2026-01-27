import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { ROUTES } from './routes';

export const applicationApi = createApi({
  reducerPath: 'applicationApi',
  baseQuery: fetchBaseQuery({ baseUrl: ROUTES.BASE_URL }),
  endpoints: (builder) => ({
    getAllJobs: builder.query({
      query: (params) => ({
        url: ROUTES.all_jobs,
        params
      }),
    }),
    getSpecificJobs: builder.query({
      query: (params) => ({
        url: ROUTES.all_jobs,
        params
      }),
    }),
  }),
});

export const { useGetAllJobsQuery } = applicationApi;
