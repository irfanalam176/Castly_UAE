import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export enum JobReportReason {
  SCAM_OR_FRAUDULENT = 'SCAM_OR_FRAUDULENT',
  MISLEADING_PAY_OR_CONDITIONS = 'MISLEADING_PAY_OR_CONDITIONS',
  POSITION_CLOSED = 'POSITION_CLOSED',
  SPAM_OR_DUPLICATE = 'SPAM_OR_DUPLICATE',
  INAPPROPRIATE_CONTENT = 'INAPPROPRIATE_CONTENT',
  OTHER = 'OTHER',
}

export type ReportJobRequest = {
  jobId: string;
  reason: JobReportReason;
  additionalDetails?: string;
};

export type ReportJobResponse = {
  reference?: string;
  data?: {
    reference?: string;
  };
};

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
      providesTags: ['Applications'],
    }),

    getHotJobs: builder.query({
      query: () => ({
        url: `${ROUTES.all_jobs}/hot-jobs`,
      }),
      providesTags: ['Applications'],
    }),

    getTalentStates: builder.query<any, void>({
      query: () => ROUTES.talent_states,
      providesTags: ['Applications'],
    }),

    getMyJobs: builder.query({
      query: params => ({
        url: ROUTES.my_jobs,
        params,
      }),
    }),
    getMySpecificJob: builder.query({
      query: params => ({
        url: `${ROUTES.my_jobs}/${params}`,
      }),
      providesTags: ['Applications'],
    }),

    getSpecificJobs: builder.query({
      query: params => {
        return {
          url: `${ROUTES.jobs}/${params.id}`,
        };
      },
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
      invalidatesTags: ['Applications'],
    }),

    getAppliedProjects: builder.query({
      query: params => ({
        url: ROUTES.get_applied_projects,
        params,
      }),
      providesTags: ['Applications'],
    }),

    // Add these endpoints inside your existing applicationApi endpoints builder:

    // ── Step 1: Profile ───────────────────────────────────────────────────────────
    saveApplicationProfile: builder.mutation({
      query: ({ jobId, payload }) => ({
        url: `${ROUTES.job_Apply}${jobId}/profile`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: ['Applications'],
    }),

    // ── Step 2: Availability ──────────────────────────────────────────────────────
    saveApplicationAvailability: builder.mutation({
      query: ({ jobId, payload }) => ({
        url: `${ROUTES.job_Apply}${jobId}/availability`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: ['Applications'],
    }),

    // ── Step 3: Portfolio ─────────────────────────────────────────────────────────
    getJobPortfolio: builder.query({
      query: params => {
        console.log('parmsn = ', params);

        return {
          url: `${ROUTES.job_Apply}${params.id}/portfolio`,
        };
      },
      providesTags: ['Applications'],
    }),

    saveApplicationPortfolio: builder.mutation({
      query: ({ jobId, payload }) => ({
        url: `${ROUTES.job_Apply}${jobId}/portfolio`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: ['Applications'],
    }),

    // ── Step 4: Message ───────────────────────────────────────────────────────────
    saveApplicationMessage: builder.mutation({
      query: ({ jobId, payload }) => ({
        url: `${ROUTES.job_Apply}${jobId}/message`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: ['Applications'],
    }),

    // ── Step 5: Review (GET) ──────────────────────────────────────────────────────
    getApplicationReview: builder.query({
      query: (jobId: any) => ({
        url: `${ROUTES.job_Apply}${jobId}/review`,
      }),
      providesTags: ['Applications'],
    }),

    // ── Submit ────────────────────────────────────────────────────────────────────
    submitApplication: builder.mutation({
      query: (jobId: string) => ({
        url: `${ROUTES.job_Apply}${jobId}/submit`,
        method: 'POST',
      }),
      invalidatesTags: ['Applications'],
    }),

    getApplyProgress: builder.query({
      query: (id: any) => ({
        url: `${ROUTES.get_apply_progress}/${id}`,
      }),
      providesTags: ['Applications'],
    }),

    reportIssue: builder.mutation({
      query: payload => ({
        url: ROUTES.report_issue,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Applications'],
    }),

    reportJob: builder.mutation<ReportJobResponse, ReportJobRequest>({
      query: ({ jobId, reason, additionalDetails }) => ({
        url: `${ROUTES.jobs}/${jobId}/report`,
        method: 'POST',
        body: {
          reason,
          ...(additionalDetails ? { additionalDetails } : {}),
        },
      }),
    }),

    bookMarkJob: builder.mutation({
      query: (id: string) => ({
        url: `${ROUTES.jobs}/${id}/bookmark`,
        method: 'POST',
      }),
      invalidatesTags: ['Applications'],
    }),

    deleteBookMarkJob: builder.mutation({
      query: (id: string) => ({
        url: `${ROUTES.jobs}/${id}/bookmark`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Applications'],
    }),

    completeJob: builder.mutation({
      query: ({ applicationId }) => ({
        url: `${ROUTES.talent_applications}/${applicationId}/complete`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Applications'],
    }),
  }),
});

export const {
  useGetAllJobsQuery,
  useApplyToProjectMutation,
  useGetAppliedProjectsQuery,
  useGetSpecificJobsQuery,
  useGetSpecificAppliedJobsQuery,
  useSaveApplicationProfileMutation,
  useSaveApplicationAvailabilityMutation,
  useSaveApplicationPortfolioMutation,
  useGetApplicationReviewQuery,
  useSubmitApplicationMutation,
  useSaveApplicationMessageMutation,
  useLazyGetApplyProgressQuery,
  useGetMyJobsQuery,
  useGetMySpecificJobQuery,
  useReportIssueMutation,
  useReportJobMutation,
  useBookMarkJobMutation,
  useDeleteBookMarkJobMutation,
  useCompleteJobMutation,
  useGetTalentStatesQuery,
  useGetJobPortfolioQuery,
  useGetHotJobsQuery,
} = applicationApi;
