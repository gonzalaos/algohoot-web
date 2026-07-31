export class Player {
  public readonly name: string;
  public points: number;

  constructor(name: string) {
    this.name = name;
    this.points = 0;
  }

  public addPoints(points: number): void {
    if (points < 0) return;
    this.points += points;
  }
}
