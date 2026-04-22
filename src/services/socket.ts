import { io, Socket } from 'socket.io-client';
import { ROUTES } from './routes';

const SOCKET_URL = `${ROUTES.SOCKET_URL}/messages`;

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socket.on('connect', () => console.log('[Socket] connected:', socket?.id));
    socket.on('disconnect', reason =>
      console.log('[Socket] disconnected:', reason),
    );
    socket.on('connect_error', err =>
      console.warn('[Socket] error:', err.message),
    );
  }

  return socket;
};

export const initSocket = (token: string): Socket => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socket.on('connect', () => console.log('[Socket] connected:', socket?.id));
    socket.on('disconnect', reason =>
      console.log('[Socket] disconnected:', reason),
    );
    socket.on('connect_error', err =>
      console.warn('[Socket] error:', err.message),
    );
  }

  return socket;
};

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
