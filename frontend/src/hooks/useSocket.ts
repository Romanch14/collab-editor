import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  io,
  Socket,
} from "socket.io-client";

export function useSocket(
  username: string | null
) {

  const [
    socket,
    setSocket,
  ] = useState<
    Socket | null
  >(null);

  const socketRef =
    useRef<
      Socket | null
    >(null);

  useEffect(() => {

    if (username === null)
      return;

    const newSocket = io(
      import.meta.env
        .VITE_BACKEND_URL
    );

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };

  }, [username]);

  useEffect(() => {

    socketRef.current =
      socket;

  }, [socket]);

  return {
    socket,
    socketRef,
  };
}