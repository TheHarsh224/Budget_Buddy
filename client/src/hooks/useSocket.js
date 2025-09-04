import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export function useSocket(enabled = true) {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const socket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:4000', {
      transports: ['websocket', 'polling']
    });

    socket.on('connect', () => {
      setConnected(true);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, [enabled]);

  return { socket: socketRef.current, connected };
}
