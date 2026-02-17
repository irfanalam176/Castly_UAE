import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const notificationsApi = createApi({
  reducerPath: 'notificationsApi',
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
  tagTypes: ['notifications'],

  endpoints: builder => ({
    getAllNotifications: builder.query({
      query: params => ({
        url: ROUTES.get_notifications,
        params,
      }),
      providesTags: ['notifications'],
    }),

  }),
});

export const { useGetAllNotificationsQuery} = notificationsApi;
