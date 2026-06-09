import {
  Middleware,
  MiddlewareAPI,
  Dispatch,
  UnknownAction,
} from '@reduxjs/toolkit';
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

const getInboxData = (store: MiddlewareAPI): any[] => {
  const inboxState = store.getState()[messageApi.reducerPath];
  const queries = inboxState?.queries ?? {};
  const inboxEntry = Object.values(queries).find(
    (entry: any) =>
      entry?.endpointName === 'messagesInbox' && entry?.status === 'fulfilled',
  ) as any;
  return inboxEntry?.data ?? [];
};

const joinAllConversations = (store: MiddlewareAPI) => {
  const socket = getSocket();
  if (!socket.connected) return;

  const inboxData = getInboxData(store);

  if (inboxData.length) {
    console.log(`[Socket] joining ${inboxData.length} conversation rooms`);
    inboxData.forEach((convo: any) => {
      socket.emit('join_conversation', { conversationId: convo.id });
    });
  }
};

export const socketMiddleware: Middleware =
  (store: MiddlewareAPI<Dispatch<UnknownAction>, any>) => next => action => {
    // Let the action pass through FIRST so RTK Query cache is updated
    const result = next(action);

    const typedAction = action as UnknownAction & {
      meta?: { arg?: { endpointName?: string } };
    };

    // After inbox query fulfills, join all rooms
    // Handles the case where socket/init fires before inbox data loads
    if (
      typedAction.type === `${messageApi.reducerPath}/executeQuery/fulfilled` &&
      typedAction.meta?.arg?.endpointName === 'messagesInbox' &&
      initialized
    ) {
      joinAllConversations(store);
    }

    // ── Socket init ───────────────────────────────────────────────────────
    if (typedAction.type === 'socket/init') {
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
        // 1. Update chat cache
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

        // 2. Update inbox cache
        store.dispatch(
          messageApi.util.updateQueryData(
            'messagesInbox',
            undefined,
            draft => {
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
            },
          ) as any,
        );

        // 3. Update unread count cache
        store.dispatch(
          messageApi.util.updateQueryData(
            'getUnreadCount',
            undefined,
            draft => {
              if (activeChatConversationId !== message.conversationId) {
                draft.unread += 1;
              }
            },
          ) as any,
        );

        // 4. Show notification if not my message and not viewing this chat
        const isMyMessage = message.senderRole === 'talent';
        const isViewingThisChat =
          activeChatConversationId === message.conversationId &&
          AppState.currentState === 'active';

        if (!isMyMessage && !isViewingThisChat) {
          const inboxData = getInboxData(store);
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
          // 1. Update chat cache — mark all messages as read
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

          // 2. Update inbox — reset unread count for this conversation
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

          // 3. Recalculate total unread AFTER inbox has been updated
          const inboxData = getInboxData(store);
          const totalUnread = inboxData.reduce(
            (sum: number, c: any) => sum + (c.unreadCount ?? 0),
            0,
          );

          store.dispatch(
            messageApi.util.updateQueryData(
              'getUnreadCount',
              undefined,
              draft => {
                draft.unread = totalUnread;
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
    if (typedAction.type === 'socket/destroy') {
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