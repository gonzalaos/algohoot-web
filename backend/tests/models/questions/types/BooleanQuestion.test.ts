import { describe, it, expect } from "vitest";
import { BooleanQuestion } from "@/models/questions/types/BooleanQuestion.js";
import { ClassicScoring } from "@/models/questions/scoring/ClassicScoring.js";

describe("BooleanQuestion", () => {
  const strategy = new ClassicScoring();

  it("debe validar como acierto cuando la respuesta del usuario coincide con correctAnswer", () => {
    const question = new BooleanQuestion(
      "1",
      "Tema",
      "Texto",
      "Exp",
      strategy,
      true,
    );

    const result = (question as any).validate(true);

    expect(result.correctHits).toBe(1);
    expect(result.incorrectHits).toBe(0);
    expect(result.totalCorrectExpected).toBe(1);
  });

  it("debe validar como error cuando el usuario envia la respuesta opuesta", () => {
    const question = new BooleanQuestion(
      "2",
      "Tema",
      "Texto",
      "Exp",
      strategy,
      false,
    );

    const result = (question as any).validate(true);

    expect(result.correctHits).toBe(0);
    expect(result.incorrectHits).toBe(1);
    expect(result.totalCorrectExpected).toBe(1);
  });

  it("debe contabilizar un error si se recibe un tipo de dato invalido (ej. string)", () => {
    const question = new BooleanQuestion(
      "3",
      "Tema",
      "Texto",
      "Exp",
      strategy,
      true,
    );

    const invalidPayload: any = "true";
    const result = (question as any).validate(invalidPayload);

    expect(result.correctHits).toBe(0);
    expect(result.incorrectHits).toBe(1);
  });
});
