import { AnswerResult } from "../AnswerTypes.js";
import { IScoringStrategy } from "./IScoringStrategy.js";

export class ClassicScoring implements IScoringStrategy {
  calculateScore(answerResult: AnswerResult): number {
    if (
      answerResult.correctHits === answerResult.totalCorrectExpected &&
      answerResult.incorrectHits === 0
    ) {
      return 1;
    }

    return 0;
  }
}
