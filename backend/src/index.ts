import express from "express";
import http from "http";
import { configureSockets } from "./sockets/socketHandler.js";
import { QuizManager } from "./services/QuizManager.js";

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

const quizManager = new QuizManager();
quizManager.loadQuestions();

app.get("/", (req, res) => {
  res.send("¡El backend de AlgoHoot está funcionando!");
});

configureSockets(server, quizManager);

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
