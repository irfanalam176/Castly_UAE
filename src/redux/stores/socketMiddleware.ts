import { Middleware, MiddlewareAPI, Dispatch, UnknownAction } from '@reduxjs/toolkit';
import { getSocket } from '../../services/socket';
import { messageApi } from '../../services/messageApi';
import { displayMessageNotification } from '../../services/notifications';
import { AppState } from 'react-native';

type Message = {
  id: string;
  text: string;
  senderRole: 'brand' | 'talent';
  read: boolean;
  createdAt: string;
  conversationId: string;
};

let initialized = false;
let activeChatConversationId: string | null = null;

export const setActiveChatId = (id: string | null) => {
  activeChatConversationId = id;
};

const joinAllConversations = (store: MiddlewareAPI) => {
  const socket = getSocket();
  if (!socket.connected) return;

  const inboxState = store.getState()[messageApi.reducerPath];

  // RTK Query stores queries with the serialized arg as key
  const queries = inboxState?.queries ?? {};
  const inboxEntry = Object.values(queries).find(
    (entry: any) =>
      entry?.endpointName === 'messagesInbox' && entry?.status === 'fulfilled',
  ) as any;

  const inboxData: any[] = inboxEntry?.data ?? [];

  if (inboxData.length) {
    console.log(`[Socket] joining ${inboxData.length} conversation rooms`);
    inboxData.forEach((convo: any) => {
      socket.emit('join_conversation', { conversationId: convo.id });
    });
  }
};
 
export const socketMiddleware: Middleware =
  (store: MiddlewareAPI<Dispatch<UnknownAction>, any>) =>
  next =>
  action => {
    // ── Let the action pass through FIRST so RTK Query cache is updated ──
    const result = next(action);

    // ── After inbox query fulfills, join all rooms ────────────────────────
    // This handles the case where socket/init fires before inbox data loads
    if (
      action.type === `${messageApi.reducerPath}/executeQuery/fulfilled` &&
      (action as any).meta?.arg?.endpointName === 'messagesInbox' &&
      initialized
    ) {
      joinAllConversations(store);
    }

    // ── Socket init ───────────────────────────────────────────────────────
    if ((action as any).type === 'socket/init') {
      // Clean up previous listeners if re-initializing
      if (initialized) {
        try {
          const socket = getSocket();
          socket.off('new_message');
          socket.off('message_read');
          socket.off('connect');
        } catch {}
        initialized = false;
      }

      initialized = true;

      const socket = getSocket();

      // ── new_message ───────────────────────────────────────────────
      socket.on('new_message', (message: Message) => {
        // Update chat cache
        store.dispatch(
          messageApi.util.updateQueryData(
            'getChat',
            { conversationId: message.conversationId },
            draft => {
              const exists = draft.messages.some(m => m.id === message.id);
              if (!exists) draft.messages.push(message);
            },
          ) as any,
        );

        // Update inbox cache
        store.dispatch(
          messageApi.util.updateQueryData('messagesInbox', undefined, draft => {
            const convo = draft.find(c => c.id === message.conversationId);
            if (!convo) return;
            const exists = convo.messages.some(
              (m: Message) => m.id === message.id,
            );
            if (!exists) {
              convo.messages = [...convo.messages, message];
              convo.updatedAt = message.createdAt;
              if (activeChatConversationId !== message.conversationId) {
                convo.unreadCount += 1;
              }
            }
          }) as any,
        );

        // Show notification
        const isMyMessage = message.senderRole === 'talent';
        const isViewingThisChat =
          activeChatConversationId === message.conversationId &&
          AppState.currentState === 'active';

        if (!isMyMessage && !isViewingThisChat) {
          // Get sender name from inbox cache
          const inboxState = store.getState()[messageApi.reducerPath];
          const queries = inboxState?.queries ?? {};
          const inboxEntry = Object.values(queries).find(
            (entry: any) =>
              entry?.endpointName === 'messagesInbox' &&
              entry?.status === 'fulfilled',
          ) as any;
          const inboxData: any[] = inboxEntry?.data ?? [];
          const convo = inboxData.find(
            (c: any) => c.id === message.conversationId,
          );
          const senderName = convo?.brand?.brandName ?? 'New message';

          displayMessageNotification({
            title: senderName,
            body: message.text,
            conversationId: message.conversationId,
          });
        }
      });

      // ── message_read ──────────────────────────────────────────────
      socket.on(
        'message_read',
        ({ conversationId }: { conversationId: string }) => {
          store.dispatch(
            messageApi.util.updateQueryData(
              'getChat',
              { conversationId },
              draft => {
                draft.messages.forEach(m => {
                  m.read = true;
                });
              },
            ) as any,
          );

          store.dispatch(
            messageApi.util.updateQueryData(
              'messagesInbox',
              undefined,
              draft => {
                const convo = draft.find(c => c.id === conversationId);
                if (convo) convo.unreadCount = 0;
              },
            ) as any,
          );
        },
      );

      // ── Join rooms on connect/reconnect ───────────────────────────
      socket.on('connect', () => {
        joinAllConversations(store);
      });

      // Join immediately if already connected and inbox data exists
      joinAllConversations(store);
    }

    // ── Socket destroy ────────────────────────────────────────────────────
    if ((action as any).type === 'socket/destroy') {
      if (initialized) {
        try {
          const socket = getSocket();
          socket.off('new_message');
          socket.off('message_read');
          socket.off('connect');
        } catch {}
      }
      initialized = false;
    }

    return result;
  };