import { AnswerResult } from "../AnswerTypes.js";

export interface IScoringStrategy {
  calculateScore(answerResult: AnswerResult): number;
}
