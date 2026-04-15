import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export const messageApi = createApi({
  reducerPath: 'messageApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Messages'],

  endpoints: builder => ({
    startConversation: builder.mutation({
      query: payload => ({
        url: ROUTES.messages_conversations,
        method: 'POST',
        body: payload,
      }),
    }),

    messagesInbox: builder.query({
      query: () => ({
        url: ROUTES.messages_inbox,
      }),
      providesTags: ['Messages'],
    }),

    getChat: builder.query({
      query: ({ conversationId }) => ({
        url: `${ROUTES.messages_conversations}/${conversationId}`,
      }),
      providesTags: ['Messages'],
    }),
  }),
});

export const {
  useStartConversationMutation,
  useMessagesInboxQuery,
  useGetChatQuery,
} = messageApi;
