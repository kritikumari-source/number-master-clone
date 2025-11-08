import React, { useState } from "react";
import Game from "./components/Game";
import type { LevelConfig } from "./games/levelConfig";
import { LEVELS } from "./games/levelConfig";
import "./App.css";
import "../src/Style/gameTheme.css";
import Board from "./components/Board";   
import Banner from "./components/Banner";


export default function App() {
  const [levelIndex, setLevelIndex] = useState<number | null>(null);

  if (levelIndex !== null) {
    return <Game level={LEVELS[levelIndex]} onExit={() => setLevelIndex(null)} />;
  }

  return (
    <div className="app-root">
      <header>
        <h1>Number Master — Clone</h1>
        <p>Match equals or pairs that sum to 10. Each level: 2 minutes.</p>
      </header>

      <section className="level-select">
        <h2>Select Level</h2>
        <div className="level-cards">
          {LEVELS.map((l, i) => (
            <button key={l.id} className="level-card" onClick={() => setLevelIndex(i)}>
              <h3>{l.name}</h3>
              <p>{l.description}</p>
              <small>Grid: {l.cols}×{l.rows}, Add rows: {l.addRowUses}</small>
            </button>
          ))}
        </div>
      </section>

      <footer>
        <small>Built for interview exercise — simple theme.</small>
      </footer>
    </div>
  );
}
