import { Button } from "@/components/ui/Button/Button";
import { LobbyLayout } from "./components/LobbyLayout";

export function LobbyHostScreen({ roomCode = "AX729B", players = [] }) {
  return (
    <LobbyLayout
      title="SALA DE ESPERA"
      roomCode={roomCode}
      playerCount={players.length}
      footer={
        <Button onClick={() => console.log("Iniciando...")}>
          COMENZAR PARTIDA
        </Button>
      }
    />
  );
}
