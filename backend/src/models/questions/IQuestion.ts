export interface IQuestion {
  id: string;
  theme: string;
  text: string;
  explanation: string;

  getScore(answer: any): number;
}
