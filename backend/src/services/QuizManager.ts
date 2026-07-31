import { Question } from "@/models/questions/Question.js";
import { QuestionFactory } from "@/models/questions/QuestionFactory.js";
import preguntasJson from "@/data/preguntas.json" with { type: "json" };

export class QuizManager {
  private questions: Question[] = [];

  public loadQuestions(): void {
    for (const item of preguntasJson) {
      try {
        const question = QuestionFactory.createFromJson(item);

        this.questions.push(question);
      } catch (error: any) {
        console.warn(`Omitiendo pregunta ID ${item.ID}: ${error.message}`);
      }
    }

    console.log(
      `Exito: Se han cargado ${this.questions.length} preguntas en memoria.`,
    );
  }

  public getQuestionById(id: string): Question | undefined {
    return this.questions.find((q) => q.id === id);
  }

  public getRandomQuestion(): Question | undefined {
    if (this.questions.length === 0) return undefined;
    const randomIndex = Math.floor(Math.random() * this.questions.length);
    return this.questions[randomIndex];
  }
}
