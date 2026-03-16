import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export const applicationApi = createApi({
  reducerPath: 'applicationApi',
  baseQuery: baseQueryWithReauth,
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
