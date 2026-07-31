import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import { QuizManager } from "@/services/QuizManager.js";

export const configureSockets = (
  server: HttpServer,
  quizManager: QuizManager,
) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket: Socket) => {
    console.log(`Un nuevo jugador se ha conectado: ${socket.id}`);

    socket.on("ping_prueba", (data) => {
      console.log(`Mensaje recibido del cliente:`, data);

      socket.emit("pong respuesta", {
        mensaje: "Conexion exitosa la backend!",
      });
    });

    socket.on("solicitar_pregunta", () => {
      const question = quizManager.getRandomQuestion();

      if (question) {
        socket.emit("nueva_pregunta", {
          id: question.id,
          theme: question.theme,
          text: question.text,
        });
      }
    });

    socket.on("disconnect", () => {
      console.log(`Un jugador se ha desconectado: ${socket.id}`);
    });
  });

  return io;
};
