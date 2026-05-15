import {
  useEffect,
} from "react";

export function useAutosave({
  isTyping,
  socket,
  document,
  setIsTyping,
}: any) {

  useEffect(() => {

    if (
      !isTyping ||
      !socket
    )
      return;

    const timeout =
      setTimeout(() => {

        socket.emit(
          "save-document",
          document
        );

        setIsTyping(false);

      }, 1000);

    return () =>
      clearTimeout(timeout);

  }, [
    document,
    isTyping,
    socket,
    setIsTyping,
  ]);
}