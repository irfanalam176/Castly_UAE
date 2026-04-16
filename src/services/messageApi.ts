import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';

export const messageApi = createApi({
  reducerPath: 'messageApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Inbox', 'Chat', 'Messages'],

  endpoints: builder => ({
    startConversation: builder.mutation({
      query: payload => ({
        url: ROUTES.messages_conversations,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Inbox']
    }),

    messagesInbox: builder.query({
      query: () => ({
        url: ROUTES.messages_inbox,
      }),
      providesTags: ['Inbox'],
    }),

    getChat: builder.query({
      query: ({ conversationId }) => ({
        url: `${ROUTES.messages_conversations}/${conversationId}`,
      }),
      providesTags: (result, error, arg) => [
        { type: 'Chat', id: arg.conversationId }
      ],
    }),

    markRead: builder.mutation({
      query: ({ conversationId }) => ({
        url: `${ROUTES.messages_conversations}/${conversationId}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Chat', id: arg.conversationId },
        'Inbox'
      ],
    }),

    messageSend: builder.mutation({
      query: payload => ({
        url: ROUTES.messages_send,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Chat', id: arg.conversationId },
        'Inbox'
      ],
    }),
  }),
});

export const {
  useStartConversationMutation,
  useMessagesInboxQuery,
  useGetChatQuery,
  useMarkReadMutation,
  useMessageSendMutation
} = messageApi;
