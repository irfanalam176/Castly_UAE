// import { createApi } from '@reduxjs/toolkit/query/react';
// import { ROUTES } from './routes';
// import { baseQueryWithReauth } from './baseQuery';

// export const messageApi = createApi({
//   reducerPath: 'messageApi',
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ['Inbox', 'Chat', 'Messages'],

//   endpoints: builder => ({
//     startConversation: builder.mutation({
//       query: payload => ({
//         url: ROUTES.messages_conversations,
//         method: 'POST',
//         body: payload,
//       }),
//       invalidatesTags: ['Inbox']
//     }),

//     messagesInbox: builder.query({
//       query: () => ({
//         url: ROUTES.messages_inbox,
//       }),
//       providesTags: ['Inbox'],
//     }),

//     getChat: builder.query({
//       query: ({ conversationId }) => ({
//         url: `${ROUTES.messages_conversations}/${conversationId}`,
//       }),
//       providesTags: (result, error, arg) => [
//         { type: 'Chat', id: arg.conversationId }
//       ],
//     }),

//     markRead: builder.mutation({
//       query: ({ conversationId }) => ({
//         url: `${ROUTES.messages_conversations}/${conversationId}/read`,
//         method: 'PATCH',
//       }),
//       invalidatesTags: (result, error, arg) => [
//         { type: 'Chat', id: arg.conversationId },
//         'Inbox'
//       ],
//     }),

//     messageSend: builder.mutation({
//       query: payload => ({
//         url: ROUTES.messages_send,
//         method: 'POST',
//         body: payload,
//       }),
//       invalidatesTags: (result, error, arg) => [
//         { type: 'Chat', id: arg.conversationId },
//         'Inbox'
//       ],
//     }),
//   }),
// });

// export const {
//   useStartConversationMutation,
//   useMessagesInboxQuery,
//   useGetChatQuery,
//   useMarkReadMutation,
//   useMessageSendMutation
// } = messageApi;

import { createApi } from '@reduxjs/toolkit/query/react';
import { ROUTES } from './routes';
import { baseQueryWithReauth } from './baseQuery';
import { getSocket } from './socket';

// ── Types ─────────────────────────────────────────────────────────────────────

export type Message = {
  id: string;
  text: string;
  senderRole: 'brand' | 'talent';
  read: boolean;
  createdAt: string;
  conversationId: string;
};

export type ChatResponse = {
  conversation: {
    id: string;
    brand: {
      id: string;
      brandName: string;
      brandLogoUrl: string | null;
    };
    talent: {
      fullName: string;
      avatarUrl: string | null;
    };
  };
  messages: Message[];
};

export type InboxItem = {
  id: string;
  brand: {
    brandName: string;
    brandLogoUrl: string | null;
  };
  messages: Message[];
  unreadCount: number;
  updatedAt: string;
  online?: boolean;
};

// ─────────────────────────────────────────────────────────────────────────────

export const messageApi = createApi({
  reducerPath: 'messageApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Inbox', 'Chat', 'Messages'],

  endpoints: builder => ({
    // ── Start conversation ──────────────────────────────────────────
    startConversation: builder.mutation({
      query: payload => ({
        url: ROUTES.messages_conversations,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Inbox'],
    }),

    // ── Inbox ───────────────────────────────────────────────────────
    messagesInbox: builder.query<InboxItem[], undefined>({
      query: () => ({ url: ROUTES.messages_inbox }),
      providesTags: ['Inbox'],

      async onCacheEntryAdded(_, { cacheDataLoaded }) {
        try {
          const { data } = await cacheDataLoaded;
          const socket = getSocket();
          data?.forEach(convo => {
            socket.emit('join_conversation', { conversationId: convo.id });
          });
        } catch {
          // query failed
        }
      },
    }),

    // ── Get chat ────────────────────────────────────────────────────
    getChat: builder.query<ChatResponse, { conversationId: string }>({
      query: ({ conversationId }) => ({
        url: `${ROUTES.messages_conversations}/${conversationId}`,
      }),
      providesTags: (result, error, arg) => [
        { type: 'Chat', id: arg.conversationId },
      ],

      // Only manages room join/leave — message updates handled by socketMiddleware
      async onCacheEntryAdded(
        { conversationId },
        { cacheDataLoaded, cacheEntryRemoved },
      ) {
        const socket = getSocket();

        try {
          await cacheDataLoaded;
          socket.emit('join_conversation', { conversationId });

          await cacheEntryRemoved;
          socket.emit('leave_conversation', { conversationId });
        } catch {
          // query failed — nothing to clean up
        }
      },
    }),

    // ── Mark read ───────────────────────────────────────────────────
    markRead: builder.mutation({
      query: ({ conversationId }) => ({
        url: `${ROUTES.messages_conversations}/${conversationId}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Chat', id: arg.conversationId },
        'Inbox',
      ],
    }),

    // ── Send message (REST fallback only) ───────────────────────────
    // Primary send is socket.emit('send_message') in ChatScreen
    // This only runs when socket.connected === false
    messageSend: builder.mutation({
      query: payload => ({
        url: ROUTES.messages_send,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Inbox'],
    }),

    getUnreadCount: builder.query<{ unread: number }, undefined>({
      query: () => ({ url: ROUTES.messages_unread }),
      providesTags: ['Inbox'],
    }),

      blockBrand: builder.mutation({
      query: payload => ({
        url: ROUTES.block_brand,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Inbox'],
    }),

    unblockBrand: builder.mutation({
      query: ({blockedUserId}) => ({
        url:  `${ROUTES.block_brand}/${blockedUserId}`,
        method: 'DELETE',
      }),
    }),

  getBlockedBrands: builder.query({
      query: () => ({ url: ROUTES.blocked_brands }),
      providesTags: ['Inbox'],
    }),
  }),
});

export const {
  useStartConversationMutation,
  useMessagesInboxQuery,
  useGetChatQuery,
  useMarkReadMutation,
  useMessageSendMutation,
  useGetUnreadCountQuery,
  useBlockBrandMutation,
  useUnblockBrandMutation,
  useGetBlockedBrandsQuery
} = messageApi;
