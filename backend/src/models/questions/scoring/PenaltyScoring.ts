import { AnswerResult } from "../AnswerTypes.js";
import { IScoringStrategy } from "./IScoringStrategy.js";

export class PenaltyScoring implements IScoringStrategy {
  calculateScore(answerResult: AnswerResult): number {
    return answerResult.correctHits - answerResult.incorrectHits;
  }
}
