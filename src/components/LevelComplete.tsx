import React from "react";

export default function LevelComplete({ success, matches, onRestart, onExit }: { success: boolean; matches: number; onRestart: () => void; onExit: () => void; }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{success ? "Level Complete!" : "Time's up"}</h2>
        <p>Matches: {matches}</p>
        <div className="modal-actions">
          <button onClick={onRestart}>Retry</button>
          <button onClick={onExit}>Exit</button>
        </div>
      </div>
    </div>
  );
}
