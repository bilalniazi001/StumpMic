import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const socketOptions = {
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 20000,
};

export const socket = io(URL, socketOptions);

export const matchSocket = io(`${URL}/matches`, socketOptions);

// Global status logging for debugging
[socket, matchSocket].forEach(s => {
  s.on('connect', () => console.log(`[Socket] Connected to ${s.nsp}`));
  s.on('connect_error', (error) => console.error(`[Socket] Connection Error in ${s.nsp}:`, error));
  s.on('reconnect_attempt', (attempt) => console.log(`[Socket] Reconnect attempt ${attempt} in ${s.nsp}`));
  s.on('disconnect', (reason) => {
    console.warn(`[Socket] Disconnected from ${s.nsp}. Reason: ${reason}`);
    if (reason === "io server disconnect") {
      // the disconnection was initiated by the server, you need to reconnect manually
      s.connect();
    }
  });
});
