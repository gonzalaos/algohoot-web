import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import { QuizManager } from "@/services/QuizManager.js";
import { LobbyManager } from "@/services/LobbyManager.js";

export const configureSockets = (
  server: HttpServer,
  quizManager: QuizManager,
  lobbyManager: LobbyManager,
) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket: Socket) => {
    console.log(`Un cliente ha establecido conexión web: ${socket.id}`);

    socket.on("create_lobby", (data) => {
      const { username } = data;
      const lobby = lobbyManager.createLobby(username);

      socket.join(lobby.code);

      console.log(
        `El cliente ${socket.id} creó la sala ${lobby.code} como host: ${username}`,
      );

      socket.emit("lobby_created", {
        lobbyCode: lobby.code,
        host: username,
      });
    });

    socket.on("join_lobby", (data) => {
      const { username, lobbyCode } = data;
      const lobby = lobbyManager.joinLobby(lobbyCode, username);

      if (lobby) {
        socket.join(lobbyCode);

        console.log(
          `El cliente ${socket.id} se unió a la sala ${lobbyCode} como invitado: ${username}`,
        );

        socket.emit("lobby_joined", {
          lobbyCode,
        });

        socket.to(lobbyCode).emit("player_joined", {
          players: lobby.players,
        });
      } else {
        console.log(
          `El cliente ${socket.id} intentó unirse a una sala inexistente: ${lobbyCode}`,
        );

        socket.emit("lobby_error", {
          message: "El código de la partida no existe.",
        });
      }
    });

    socket.on("get_lobby_info", (lobbyCode) => {
      const lobby = lobbyManager.getLobby(lobbyCode);

      if (lobby) {
        socket.emit("lobby_info", {
          players: lobby.players,
        });
      }
    });

    socket.on("submit_question", () => {
      const question = quizManager.getRandomQuestion();
      if (question) {
        socket.emit("new_question", {
          id: question.id,
          theme: question.theme,
          text: question.text,
        });
      }
    });

    socket.on("disconnect", () => {
      console.log(`Un cliente se ha desconectado: ${socket.id}`);
    });
  });

  return io;
};
