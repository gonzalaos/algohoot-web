import { AnswerResult } from "../AnswerTypes.js";
import { IScoringStrategy } from "./IScoringStrategy.js";

export class PartialScoring implements IScoringStrategy {
  calculateScore(answerResult: AnswerResult): number {
    if (answerResult.incorrectHits > 0) {
      return 0;
    }

    return answerResult.correctHits;
  }
}
