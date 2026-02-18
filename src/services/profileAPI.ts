import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  tagTypes:['Profile'],
  baseQuery: fetchBaseQuery({
    baseUrl: ROUTES.BASE_URL,
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem('isAuth');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({

    // POST
    addUserData: builder.mutation({
      query: (payload) => ({
        url: ROUTES.add_user_data,
        method: 'POST',
        body: payload,
      }),
       invalidatesTags: ['Profile'],
    }),

    createBundleSkills: builder.mutation({
      query: (payload) => ({
        url: ROUTES.create_skills_bundle,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Profile'],
    }),

    addUserBankDetails: builder.mutation({
      query: (payload) => ({
        url: ROUTES.portfolio_bank_accounts,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Profile'],
    }),

    filesPresign: builder.mutation({
      query: (payload) => ({
        url: ROUTES.files_presign,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Profile'],
    }),

    uploadBulkMedia: builder.mutation({
      query: (payload) => ({
        url: ROUTES.portfolio_create_bulk_media,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Profile'],
    }),

    // PATCH / PUT
    updateMeasurements: builder.mutation({
      query: (payload) => ({
        url: ROUTES.portfolio_create_or_update_measurement,
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: ['Profile'],
    }),

    getProfile: builder.query<any, void>({
          query: () => ROUTES.portfolio,
            providesTags: ['Profile'],
        }),
    getPortfolio: builder.query<any, void>({
          query: () => ROUTES.auth_profile,
            providesTags: ['Profile'],
        }),
        

   deleteMedia:builder.mutation({
    query:(params)=>({
      url:`${ROUTES.delete_portfolio_media}/${params.id}`,
      method:"DELETE"
    }),
    invalidatesTags: ['Profile'],
   }),
   
   updateDescription:builder.mutation({
    query:(payload)=>({
      url:ROUTES.update_description,
      method:"PUT",
      body:payload
    }),
     invalidatesTags: ['Profile'] 
   }),

   updateBankAccount:builder.mutation({
    query:({id,payload})=>({
      url:`${ROUTES.portfolio_bank_accounts}/${id}`,
      method:"PUT",
      body:payload
    }),
     invalidatesTags: ['Profile'] 
   }),

   createMedia: builder.mutation({
    query: (payload) => ({
      url: ROUTES.create_media,
      method: 'POST',
      body: payload,
    }),
     invalidatesTags: ['Profile'],
   }),
  }),
});

export const {
  useAddUserDataMutation,
  useCreateBundleSkillsMutation,
  useAddUserBankDetailsMutation,
  useFilesPresignMutation,
  useUploadBulkMediaMutation,
  useUpdateMeasurementsMutation,
  useGetProfileQuery,
  useDeleteMediaMutation,
  useGetPortfolioQuery,
  useLazyGetPortfolioQuery,
  useUpdateDescriptionMutation,
  useUpdateBankAccountMutation,
  useCreateMediaMutation,
} = profileApi;
