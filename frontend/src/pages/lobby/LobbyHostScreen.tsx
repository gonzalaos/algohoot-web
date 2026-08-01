import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { LobbyLayout } from "./components/LobbyLayout";
import { socket } from "@/config/socket";

interface LobbyHostScreenProps {
  roomCode?: string;
}

export function LobbyHostScreen({ roomCode }: LobbyHostScreenProps) {
  const [playerCount, setPlayerCount] = useState(0);

  useEffect(() => {
    socket.emit("get_lobby_info", roomCode);

    socket.on("lobby_info", (data) => {
      setPlayerCount(data.players.length);
    });

    socket.on("player_joined", (data) => {
      setPlayerCount(data.players.length);
    });

    return () => {
      socket.off("lobby_info");
      socket.off("player_joined");
    };
  }, [roomCode]);

  return (
    <LobbyLayout
      title="SALA DE ESPERA"
      roomCode={roomCode || "CARGANDO..."}
      playerCount={playerCount}
      footer={
        <Button onClick={() => console.log("Iniciando...")}>
          COMENZAR PARTIDA
        </Button>
      }
    />
  );
}
