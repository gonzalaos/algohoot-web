import { Player } from "@/models/Player.js";

export class Lobby {
  public players: Player[] = [];

  constructor(
    public code: string,
    public host: Player,
  ) {
    this.players.push(host);
  }

  public addPlayer(player: Player) {
    this.players.push(player);
  }
}
