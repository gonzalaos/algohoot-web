import { describe, it, expect } from "vitest";
import { QuestionFactory } from "@/models/questions/QuestionFactory.js";
import { BooleanQuestion } from "@/models/questions/types/BooleanQuestion.js";
import { PenaltyScoring } from "@/models/questions/scoring/PenaltyScoring.js";
import { ClassicScoring } from "@/models/questions/scoring/ClassicScoring.js";

describe("QuestionFactory", () => {
  it("debe crear una BooleanQuestion con ClassicScoring por defecto", () => {
    const jsonItem = {
      ID: 101,
      Tipo: "Verdadero Falso",
      Tema: "Geografia",
      Pregunta: "El agua moja",
      respuesta: "1",
      "Texto respuesta": "Por supuesto",
    };

    const question = QuestionFactory.createFromJson(jsonItem);

    expect(question).toBeInstanceOf(BooleanQuestion);
    expect(question.id).toBe("101");
    expect(question.theme).toBe("Geografia");
    expect((question as any).scoringStrategy).toBeInstanceOf(ClassicScoring);
  });

  it("debe asignar PenaltyScoring si el string del tipo incluye la palabra 'penalidad'", () => {
    const jsonItem = {
      ID: 102,
      Tipo: "Verdadero Falso Penalidad",
      Tema: "Matematica",
      Pregunta: "2+2=5",
      respuesta: "2",
      "Texto respuesta": "Es 4",
    };

    const question = QuestionFactory.createFromJson(jsonItem);
    expect((question as any).scoringStrategy).toBeInstanceOf(PenaltyScoring);
  });

  it("debe parsear correctamente la respuesta correcta cuando el valor es '2' (False)", () => {
    const jsonItem = {
      ID: 103,
      Tipo: "Verdadero Falso",
      Tema: "Logica",
      Pregunta: "Esta afirmacion es falsa",
      respuesta: "2",
      "Texto respuesta": "Explicacion",
    };

    const question = QuestionFactory.createFromJson(jsonItem);

    expect((question as any).correctAnswer).toBe(false);
  });

  it("debe lanzar un error si se intenta crear un tipo de pregunta no implementado", () => {
    const jsonItem = {
      Tipo: "Ordered Choice",
    };

    expect(() => {
      QuestionFactory.createFromJson(jsonItem);
    }).toThrow("OrderedChoiceQuestion not implemented yet");
  });
});
