import { describe, it, expect, beforeEach, vi } from "vitest";
import { QuizManager } from "@/services/QuizManager.js";
import { BooleanQuestion } from "@/models/questions/types/BooleanQuestion.js";

vi.mock("../../src/data/preguntas.json", () => ({
  default: [
    {
      ID: "1",
      Tema: "CIENCIAS",
      Tipo: "Verdadero Falso",
      Pregunta: "El agua hierve a 100 grados",
      Respuesta: "1",
      "Texto respuesta": "A nivel del mar, si.",
    },
    {
      ID: "2",
      Tema: "HISTORIA",
      Tipo: "Multiple Choice Simple",
      Pregunta: "Pregunta no soportada aun",
      Respuesta: "3",
      "Texto respuesta": "...",
    },
  ],
}));

describe("QuizManager", () => {
  let quizManager: QuizManager;

  beforeEach(() => {
    quizManager = new QuizManager();
  });

  it("debe cargar exitosamente solo las preguntas soportadas (Verdadero Falso)", () => {
    quizManager.loadQuestions();

    const question1 = quizManager.getQuestionById("1");
    const question2 = quizManager.getQuestionById("2");

    expect(question1).toBeDefined();
    expect(question1).toBeInstanceOf(BooleanQuestion);
    expect(question2).toBeUndefined();
  });

  it("debe devolver una pregunta al azar de las disponibles", () => {
    quizManager.loadQuestions();

    const randomQuestion = quizManager.getRandomQuestion();

    expect(randomQuestion).toBeDefined();
    expect(randomQuestion?.id).toBe("1");
  });

  it("debe retornar undefined si se pide una pregunta al azar y no hay ninguna cargada", () => {
    const randomQuestion = quizManager.getRandomQuestion();

    expect(randomQuestion).toBeUndefined();
  });
});
