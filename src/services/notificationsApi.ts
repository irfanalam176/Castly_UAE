import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export const notificationsApi = createApi({
  reducerPath: 'notificationsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['notifications'],

  endpoints: builder => ({
    getAllNotifications: builder.query({
      query: () => ({
        url: ROUTES.talent_notifications,
      }),
      providesTags: ['notifications'],
    }),

    deleteNotification: builder.mutation({
      query: (id: string) => ({
        url: `${ROUTES.talent_notifications}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['notifications'],
    }),
    deleteAllNotification: builder.mutation({
      query: () => ({
        url: `${ROUTES.talent_notifications}/delete-all`,
        method: 'DELETE',
      }),
      invalidatesTags: ['notifications'],
    }),

    readNotification: builder.mutation({
      query: (id: string) => ({
        url: `${ROUTES.talent_notifications}/${id}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['notifications'],
    }),

    readAllNotification: builder.mutation({
      query: () => ({
        url: `${ROUTES.talent_notifications}/read-all`,
        method: 'PATCH',
      }),
      invalidatesTags: ['notifications'],
    }),
  }),
});

export const {
  useGetAllNotificationsQuery,
  useDeleteNotificationMutation,
  useReadNotificationMutation,
  useReadAllNotificationMutation,
  useDeleteAllNotificationMutation,
} = notificationsApi;
