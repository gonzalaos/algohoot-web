import { useEffect, useState } from "react";
import { LobbyLayout } from "./components/LobbyLayout";
import styles from "./LobbyScreen.module.css";
import { socket } from "@/config/socket";

interface LobbyGuestScreenProps {
  roomCode?: string;
}

export function LobbyGuestScreen({ roomCode }: LobbyGuestScreenProps) {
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
      subtitle="Esperando a que el anfitrión comience"
      roomCode={roomCode || "CARGANDO..."}
      playerCount={playerCount}
    >
      <div className={styles.waitingContainer}>
        <svg
          className={styles.spinner}
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className={styles.spinnerCircle}
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            style={{ opacity: 0.25 }}
          ></circle>
          <path
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            style={{ opacity: 0.75 }}
          ></path>
        </svg>
        <div className={styles.waitingMessage}>
          La partida comenzará en breve...
        </div>
      </div>
    </LobbyLayout>
  );
}
