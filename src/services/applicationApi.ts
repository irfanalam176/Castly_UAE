import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const applicationApi = createApi({
  reducerPath: 'applicationApi',
  baseQuery: fetchBaseQuery({
    baseUrl: ROUTES.BASE_URL,
    prepareHeaders: async headers => {
      const token = await AsyncStorage.getItem('isAuth');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers; 
    },
  }),
  tagTypes: ['Applications'],

  endpoints: builder => ({
    getAllJobs: builder.query({
      query: params => ({
        url: ROUTES.all_jobs,
        params,
      }),
    }),

    getSpecificJobs: builder.query({
      query: params => ({
        url: `${ROUTES.specific_job}${params.id}`,
      }),
    }),
    getSpecificAppliedJobs: builder.query({
      query: params => ({
        url: `${ROUTES.specific_applied_job}${params.id}`,
      }),
    }),

    applyToProject: builder.mutation({
      query: ({ projectId, payload }) => ({
        url: `${ROUTES.project_apply}${projectId}/apply`,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags:["Applications"],
      
    }),

    getAppliedProjects: builder.query({
      query: (params) => ({
        url: ROUTES.get_applied_projects,
        params,
      }),
      providesTags:["Applications"]
    }) 
  }),
});

export const { useGetAllJobsQuery,useApplyToProjectMutation,useGetAppliedProjectsQuery,useGetSpecificJobsQuery,useGetSpecificAppliedJobsQuery} = applicationApi;
