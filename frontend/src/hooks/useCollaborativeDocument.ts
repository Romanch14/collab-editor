import {
  useEffect,
} from "react";

import type {
  ChangeData,
} from "../types/socket";

export function useCollaborativeDocument({
  id,
  socket,
  username,
  editorRef,
  isRemoteChangeRef,
  setDocument,
  setUsers,
  setTypingUser,
  setShowTyping,
  typingTimeoutRef,
  setCursors,
}: any) {

  useEffect(() => {

    if (
      !id ||
      !socket ||
      username === null
    )
      return;

    socket.emit(
      "join-document",
      {
        documentId: id,
        username,
      }
    );

    // LOAD DOCUMENT
    socket.on(
      "load-document",
      (data: string) => {

        setDocument(data);
      }
    );

    // RECEIVE CHANGES
    socket.on(
      "receive-changes",
      (changeData: ChangeData) => {

        if (!editorRef.current)
          return;

        const editor =
          editorRef.current;

        const model =
          editor.getModel();

        if (!model)
          return;

        isRemoteChangeRef.current =
          true;

        model.pushEditOperations(
          [],
          [
            {
              range: {
                startLineNumber:
                  changeData.range
                    .startLine,

                startColumn:
                  changeData.range
                    .startColumn,

                endLineNumber:
                  changeData.range
                    .endLine,

                endColumn:
                  changeData.range
                    .endColumn,
              },

              text:
                changeData.text,
            },
          ],
          () => null
        );

        isRemoteChangeRef.current =
          false;
      }
    );

    // USERS UPDATE
    socket.on(
      "users-update",
      (usersList: string[]) => {

        setUsers(usersList);
      }
    );

    // TYPING
    socket.on(
      "show-typing",
      (typingUser: string) => {

        setTypingUser(
          typingUser
        );

        setShowTyping(true);

        if (
          typingTimeoutRef.current
        ) {

          clearTimeout(
            typingTimeoutRef.current
          );
        }

        typingTimeoutRef.current =
          window.setTimeout(() => {

            setShowTyping(false);

          }, 1000);
      }
    );

    // LIVE CURSOR
    socket.on(
      "receive-cursor",
      ({
        username,
        position,
      }: any) => {

        setCursors(
          (prev: any) => ({
            ...prev,
            [username]:
              position,
          })
        );
      }
    );

    // REMOVE CURSOR
    socket.on(
      "remove-cursor",
      (
        disconnectedUser:
        string
      ) => {

        setCursors(
          (prev: any) => {

            const updated = {
              ...prev,
            };

            delete updated[
              disconnectedUser
            ];

            return updated;
          }
        );
      }
    );

    return () => {

      socket.emit(
        "leave-document"
      );

      socket.off(
        "load-document"
      );

      socket.off(
        "receive-changes"
      );

      socket.off(
        "users-update"
      );

      socket.off(
        "show-typing"
      );

      socket.off(
        "receive-cursor"
      );

      socket.off(
        "remove-cursor"
      );
    };

  }, [
    id,
    socket,
    username,
    editorRef,
    isRemoteChangeRef,
    setDocument,
    setUsers,
    setTypingUser,
    setShowTyping,
    typingTimeoutRef,
    setCursors,
  ]);
}