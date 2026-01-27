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
    }),

    addUserBankDetails: builder.mutation({
      query: (payload) => ({
        url: ROUTES.portfolio_bank_accounts,
        method: 'POST',
        body: payload,
      }),
    }),

    filesPresign: builder.mutation({
      query: (payload) => ({
        url: ROUTES.files_presign,
        method: 'POST',
        body: payload,
      }),
    }),

    uploadBulkMedia: builder.mutation({
      query: (payload) => ({
        url: ROUTES.portfolio_create_bulk_media,
        method: 'POST',
        body: payload,
      }),
    }),

    // PATCH / PUT
    updateMeasurements: builder.mutation({
      query: (payload) => ({
        url: ROUTES.portfolio_create_or_update_measurement,
        method: 'PUT',
        body: payload,
      }),
    }),

    getProfile: builder.query<any, void>({
          query: () => ROUTES.portfolio,
            providesTags: ['Profile'],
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
  useGetProfileQuery
} = profileApi;
