import { ReactNode } from "react";
import styles from "../LobbyScreen.module.css";

interface LobbyLayoutProps {
  title: string;
  subtitle?: string;
  roomCode: string;
  playerCount: number;
  children?: ReactNode;
  footer?: ReactNode;
}

export function LobbyLayout({
  title,
  subtitle,
  roomCode,
  playerCount,
  children,
  footer,
}: LobbyLayoutProps) {
  return (
    <div className={styles.screenWrapper}>
      <main className={styles.card}>
        <header className={styles.header}>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </header>

        <div className={styles.roomInfo}>
          <span className={styles.roomLabel}>CÓDIGO DE SALA</span>
          <div className={styles.roomCode}>{roomCode}</div>
        </div>

        <div className={styles.playerCountContainer}>
          <span className={styles.playerCountLabel}>
            Cantidad de jugadores:
          </span>
          <div className={styles.playerCountValue}>
            <span>{playerCount}</span>
            <span className={styles.statusDot}>
              <span className={styles.pulse}></span>
              <span className={styles.dot}></span>
            </span>
          </div>
        </div>

        {children}

        {footer && <div className={styles.footerAction}>{footer}</div>}
      </main>
    </div>
  );
}
