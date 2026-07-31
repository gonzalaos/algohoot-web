import { Question } from "../Question.js";
import { IScoringStrategy } from "../scoring/IScoringStrategy.js";
import { AnswerResult, AnswerPayload } from "../AnswerTypes.js";

export class BooleanQuestion extends Question {
  constructor(
    id: string,
    theme: string,
    text: string,
    explanation: string,
    scoringStrategy: IScoringStrategy,
    private correctAnswer: boolean,
  ) {
    super(id, theme, text, explanation, scoringStrategy);
  }

  protected validate(answer: AnswerPayload): AnswerResult {
    const totalCorrectExpected = 1;

    if (typeof answer !== "boolean") {
      return {
        correctHits: 0,
        incorrectHits: 1,
        totalCorrectExpected,
      };
    }

    const isCorrect = answer === this.correctAnswer;

    return {
      correctHits: isCorrect ? 1 : 0,
      incorrectHits: isCorrect ? 0 : 1,
      totalCorrectExpected,
    };
  }
}
