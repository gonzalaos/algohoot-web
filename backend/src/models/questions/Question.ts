import { IQuestion } from "./IQuestion.js";
import { IScoringStrategy } from "./scoring/IScoringStrategy.js";
import { AnswerPayload, AnswerResult } from "./AnswerTypes.js";

export abstract class Question implements IQuestion {
  constructor(
    public id: string,
    public theme: string,
    public text: string,
    public explanation: string,
    protected scoringStrategy: IScoringStrategy,
  ) {}

  protected abstract validate(answer: AnswerPayload): AnswerResult;

  public getScore(answer: AnswerPayload): number {
    const result = this.validate(answer);

    return this.scoringStrategy.calculateScore(result);
  }
}
