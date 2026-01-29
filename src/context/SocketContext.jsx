import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [orderUpdates, setOrderUpdates] = useState({});

  useEffect(() => {
    const newSocket = io('https://ordermanagmentserver.onrender.com', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });
    setSocket(newSocket);

    newSocket.on('orderUpdate', (data) => {
      setOrderUpdates(prev => ({
        ...prev,
        [data.orderId]: data.status
      }));
    });

    newSocket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    return () => newSocket.close();
  }, []);

  const subscribeToOrder = (orderId) => {
    if (socket) {
      socket.emit('subscribe', orderId);
    }
  };

  const unsubscribeFromOrder = (orderId) => {
    if (socket) {
      socket.emit('unsubscribe', orderId);
    }
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        orderUpdates,
        subscribeToOrder,
        unsubscribeFromOrder
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};