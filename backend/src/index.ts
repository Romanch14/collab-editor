import express from "express";

import http
from "http";

import {
  Server,
} from "socket.io";

import cors
from "cors";

import {
  registerDocumentHandlers,
} from "./socket/handlers/documentHandlers";

import {
  handleDisconnect,
} from "./socket/handlers/disconnectHandler";

const app =
  express();

app.use(cors());

const server =
  http.createServer(app);

const io =
  new Server(server, {
    cors: {
      origin:
        process.env
          .FRONTEND_URL,
    },
  });

io.on(
  "connection",

  (socket) => {

    console.log(
      "User connected:",
      socket.id
    );

    registerDocumentHandlers(
      io,
      socket
    );

    socket.on(
      "leave-document",

      () => {
        handleDisconnect(
          io,
          socket
        );
      }
    );

    socket.on(
      "disconnect",

      () => {

        console.log(
          "User disconnected:",
          socket.id
        );

        handleDisconnect(
          io,
          socket
        );
      }
    );
  }
);

server.listen(
  3001,

  () => {

    console.log(
      "Server running on port 3001"
    );
  }
);