export type AnswerPayload = boolean | number[];

export type AnswerResult = {
  correctHits: number;
  incorrectHits: number;
  totalCorrectExpected: number;
};
