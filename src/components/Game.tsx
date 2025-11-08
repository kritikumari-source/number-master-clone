
import React, { useEffect, useState } from "react";
import type { LevelConfig } from "../games/levelConfig";
import { generateBoard, cloneBoard, isMatch, addRow } from "../games/utils";
import Board from "./Board";
import HUD from "./HUD";
import type { CellData } from "../games/types";
import LevelComplete from "./LevelComplete";
// import Board from "../components/Board";

import Banner from "../components/Banner";
 

type Props = {
  level: LevelConfig;
  onExit: () => void;
};

export default function Game({ level, onExit }: Props) {
  const [board, setBoard] = useState<CellData[][]>(() =>
    generateBoard(level.rows, level.cols, level.startFilledRows)
  );
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(level.timeLimitSec);
  const [running, setRunning] = useState<boolean>(true);
  const [addUses, setAddUses] = useState<number>(level.addRowUses);
  const [matches, setMatches] = useState<number>(0);
  const [score, setScore] = useState<number>(0); // ✅ New: total score
  const [showResult, setShowResult] = useState<{ success: boolean; matched: number } | null>(null);

  // ✅ Popup state for “+score” animation
  const [scorePopups, setScorePopups] = useState<
    { id: number; value: number; x: number; y: number }[]
  >([]);

  // timer
  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      finishLevel();
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [running, timeLeft]);

  function handleCellClick(r: number, c: number) {
    const cell = board[r][c];
    if (!cell || cell.locked || cell.value == null || cell.matched) return;

    if (!selected) {
      setSelected({ r, c });
      return;
    }

    if (selected.r === r && selected.c === c) {
      setSelected(null);
      return;
    }

    const a = board[selected.r][selected.c];
    const b = cell;

    // ✅ Check for valid match (same or sum = 10)
    if (isMatch(a, b)) {
      const pointsEarned = 100 + Math.floor(Math.random() * 50); // dynamic points

      // Update board
      setBoard((prev) => {
        const nb = cloneBoard(prev);
        nb[selected.r][selected.c].matched = true;
        nb[r][c].matched = true;
        return nb;
      });

      // Update score
      setScore((s) => s + pointsEarned);
      setMatches((m) => m + 1);

      // 🎇 Popup position (roughly near matched cell)
      const boardEl = document.querySelector(".board");
      if (boardEl) {
        const rect = boardEl.getBoundingClientRect();
        const cellWidth = rect.width / board[0].length;
        const cellHeight = rect.height / board.length;

        const x = rect.left + c * cellWidth + cellWidth / 2 - 25;
        const y = rect.top + r * cellHeight + cellHeight / 2 - 25;

        const id = Date.now();
        setScorePopups((prev) => [...prev, { id, value: pointsEarned, x, y }]);
        setTimeout(() => {
          setScorePopups((prev) => prev.filter((p) => p.id !== id));
        }, 800);
      }
    } else {
      // ❌ Invalid match visual feedback
      setBoard((prev) => {
        const nb = cloneBoard(prev);
        nb[r][c] = { ...nb[r][c], invalid: true } as any;
        nb[selected.r][selected.c] = { ...nb[selected.r][selected.c], invalid: true } as any;
        return nb;
      });
      setTimeout(() => {
        setBoard((prev) => {
          const nb = cloneBoard(prev);
          delete (nb[r][c] as any).invalid;
          delete (nb[selected.r][selected.c] as any).invalid;
          return nb;
        });
      }, 350);
    }

    setSelected(null);
  }

  function useAddRow() {
    if (addUses <= 0) return;
    setBoard((prev) => addRow(prev));
    setAddUses((u) => u - 1);
  }

  function finishLevel() {
    const success = level.targetMatches ? matches >= level.targetMatches : true;
    setShowResult({ success, matched: matches });
  }

  function restart() {
    setBoard(generateBoard(level.rows, level.cols, level.startFilledRows));
    setSelected(null);
    setTimeLeft(level.timeLimitSec);
    setRunning(true);
    setAddUses(level.addRowUses);
    setMatches(0);
    setScore(0);
    setShowResult(null);
  }

  const [bannerType, setBannerType] = useState<"amazing" | "wellDone" | null>(null);

  const handleAmazing = () => {
    setBannerType("amazing");
    setTimeout(() => setBannerType(null), 2000);
  };

  const handleWellDone = () => {
    setBannerType("wellDone");
    setTimeout(() => setBannerType(null), 2500);
  };

  return (
    <div className="game-root" style={{ position: "relative", overflow: "hidden" }}>
      <HUD
        timeLeft={timeLeft}
        onExit={onExit}
        onAddRow={useAddRow}
        addUses={addUses}
        matches={matches}
        running={running}
        levelName={level.name}
      />

      {/* ✅ Pass score to HUD if you want */}
      <div className="score-display">Score: {score}</div>

      <Board board={board} selected={selected} onCellClick={handleCellClick} />
      
      {/* ✅ Animated popups */}
      {scorePopups.map((popup) => (
        <div
          key={popup.id}
          className="score-popup"
          style={{
            position: "absolute",
            top: popup.y,
            left: popup.x,
          }}
        >
          +{popup.value}
        </div>
      ))}

      {showResult && (
        <LevelComplete
          success={showResult.success}
          matches={showResult.matched}
          onRestart={restart}
          onExit={onExit}
        />
      )}
    </div>
  );
}

// import React, { useState } from "react";
// import Board from "../components/Board";
// import Banner from "../components/Banner";

// export default function Game() {
//   const [bannerType, setBannerType] = useState<"amazing" | "wellDone" | null>(null);

//   const handleAmazing = () => {
//     setBannerType("amazing");
//     setTimeout(() => setBannerType(null), 2000);
//   };

//   const handleWellDone = () => {
//     setBannerType("wellDone");
//     setTimeout(() => setBannerType(null), 2500);
//   };

//   return (
//     <div className="game-root">
//       <Board /* props here */ />

//       {/* 🎉 Show banner based on type */}
//       {bannerType && (
//         <Banner
//           text={bannerType === "amazing" ? "Amazing!" : "Well done!"}
//           type={bannerType}
//           show={true}
//         />
//       )}

//       {/* For testing, you can add temporary buttons */}
//       <div style={{ marginTop: "20px" }}>
//         <button onClick={handleAmazing}>Show Amazing</button>
//         <button onClick={handleWellDone}>Show Well Done</button>
//       </div>
//     </div>
//   );
// }
