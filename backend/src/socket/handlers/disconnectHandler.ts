import {Server,Socket,} from "socket.io";

import {roomUsers,socketRooms,socketUsers,} from "../rooms";

export function handleDisconnect(
  io: Server,
  socket: Socket
) {

  const documentId =
    socketRooms[
      socket.id
    ];

  const username =
    socketUsers[
      socket.id
    ];

  if (
    documentId &&
    username
  ) {

    socket.broadcast
      .to(documentId)
      .emit(
        "remove-cursor",
        username
      );

    roomUsers[
      documentId
    ] =
      roomUsers[
        documentId
      ].filter(
        (name) =>
          name !== username
      );

    io.to(documentId).emit(
      "users-update",
      roomUsers[
        documentId
      ]
    );

    delete socketRooms[
      socket.id
    ];

    delete socketUsers[
      socket.id
    ];
  }
}