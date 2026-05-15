import {
  Server,
  Socket,
} from "socket.io";

import {
  roomUsers,
  socketRooms,
  socketUsers,
} from "../rooms";

import {
  createDocument,
  getDocument,
  saveDocument,
} from "../../services/documentService";

import {
  JoinDocumentPayload,
} from "../../types/socket";

export function registerDocumentHandlers(
  io: Server,
  socket: Socket
) {

  // JOIN
  socket.on(
    "join-document",

    async ({
      documentId,
      username,
    }: JoinDocumentPayload) => {

      socket.join(
        documentId
      );

      socketRooms[socket.id] =
        documentId;

      socketUsers[socket.id] =
        username;

      if (
        !roomUsers[
          documentId
        ]
      ) {

        roomUsers[
          documentId
        ] = [];
      }

      if (
        !roomUsers[
          documentId
        ].includes(
          username
        )
      ) {

        roomUsers[
          documentId
        ].push(
          username
        );
      }

      io.to(documentId).emit(
        "users-update",
        roomUsers[
          documentId
        ]
      );

      const data =
        await getDocument(
          documentId
        );

      if (!data) {

        await createDocument(
          documentId
        );

        socket.emit(
          "load-document",
          ""
        );

      } else {

        socket.emit(
          "load-document",
          data.content
        );
      }
    }
  );

  // SAVE
  socket.on(
    "save-document",

    async (
      content: string
    ) => {

      const documentId =
        socketRooms[
          socket.id
        ];

      if (!documentId)
        return;

      await saveDocument(
        documentId,
        content
      );
    }
  );

  // CHANGES
  socket.on(
    "send-changes",

    (
      changeData
    ) => {

      const documentId =
        socketRooms[
          socket.id
        ];

      if (!documentId)
        return;

      socket
        .to(documentId)
        .emit(
          "receive-changes",
          changeData
        );
    }
  );

  // TYPING
  socket.on(
    "typing",

    () => {

      const documentId =
        socketRooms[
          socket.id
        ];

      if (!documentId)
        return;

      socket.broadcast
        .to(documentId)
        .emit(
          "show-typing",
          socketUsers[
            socket.id
          ]
        );
    }
  );

  // CURSOR
  socket.on(
    "cursor-position",

    (
      position: string
    ) => {

      const documentId =
        socketRooms[
          socket.id
        ];

      if (!documentId)
        return;

      socket.broadcast
        .to(documentId)
        .emit(
          "receive-cursor",
          {
            username:
              socketUsers[
                socket.id
              ],

            position,
          }
        );
    }
  );
}