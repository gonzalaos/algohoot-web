import { BooleanQuestion } from "./types/BooleanQuestion.js";
import { ClassicScoring } from "./scoring/ClassicScoring.js";
import { PartialScoring } from "./scoring/PartialScoring.js";
import { PenaltyScoring } from "./scoring/PenaltyScoring.js";
import { IScoringStrategy } from "./scoring/IScoringStrategy.js";

export class QuestionFactory {
  public static createFromJson(jsonItem: any) {
    const questionType = String(jsonItem.Tipo).toLowerCase();

    const strategy = this.determineScoringStrategy(questionType);

    if (questionType.includes("verdadero falso")) {
      return this.createBooleanQuestion(jsonItem, strategy);
    }

    if (questionType.includes("multiple choice")) {
      // return this.createMultipleChoiceQuestion(jsonItem, strategy);
      throw new Error("MultipleChoiceQuestion not implemented yet");
    }

    if (questionType.includes("ordered choice")) {
      // return this.createOrderedChoiceQuestion(jsonItem, strategy);
      throw new Error("OrderedChoiceQuestion not implemented yet");
    }

    if (questionType.includes("group choice")) {
      // return this.createGroupChoiceQuestion(jsonItem, strategy);
      throw new Error("GroupChoiceQuestion not implemented yet");
    }

    throw new Error(`Unsupported question type: ${questionType}`);
  }

  private static determineScoringStrategy(
    questionType: string,
  ): IScoringStrategy {
    if (questionType.includes("penalidad")) {
      return new PenaltyScoring();
    }

    if (questionType.includes("parcial")) {
      return new PartialScoring();
    }

    return new ClassicScoring();
  }

  private static createBooleanQuestion(
    jsonItem: any,
    strategy: IScoringStrategy,
  ): BooleanQuestion {
    const correctAnswer = jsonItem.respuesta === "1";

    return new BooleanQuestion(
      String(jsonItem.ID),
      jsonItem.Tema,
      jsonItem.Pregunta,
      jsonItem["Texto respuesta"],
      strategy,
      correctAnswer,
    );
  }
}
