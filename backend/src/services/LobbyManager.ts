import { Lobby } from "@/models/Lobby.js";
import { Player } from "@/models/Player.js";

export class LobbyManager {
  private lobbies: Map<string, Lobby> = new Map();

  public createLobby(hostName: string): Lobby {
    const code = this.generateCode();
    const host = new Player(hostName);
    const lobby = new Lobby(code, host);

    this.lobbies.set(code, lobby);
    return lobby;
  }

  public joinLobby(code: string, playerName: string): Lobby | null {
    const lobby = this.getLobby(code);

    if (!lobby) {
      return null;
    }

    const player = new Player(playerName);
    lobby.addPlayer(player);
    return lobby;
  }

  private generateCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  public getLobby(code: string): Lobby | undefined {
    return this.lobbies.get(code.toUpperCase());
  }
}
