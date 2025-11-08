import React, { useState } from "react";
import type { CellData } from "../games/types";
import Cell from "./Cell";

type Props = {
  board: CellData[][];
  selected: { r: number; c: number } | null;
  onCellClick: (r: number, c: number) => void;
  popupPoints?: number; // optional score popup points
  popupPos?: { x: number; y: number }; // optional popup position
  showScorePopup?: boolean;
};

export default function Board({
  board,
  selected,
  onCellClick,
  popupPoints,
  popupPos,
  showScorePopup,
}: Props) {
  return (
    <div
      className="board"
      style={{
        gridTemplateColumns: `repeat(${board[0].length}, 1fr)`,
        position: "relative", // 🔥 important for positioning popup
      }}
    >
      {board.map((row, rIdx) =>
        row.map((cell, cIdx) => (
          <Cell
            key={cell.id}
            data={cell}
            isSelected={!!selected && selected.r === rIdx && selected.c === cIdx}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onCellClick(rIdx, cIdx);
            }}
          />
        ))
      )}

      {/* ✅ Score Popup */}
      {showScorePopup && popupPos && (
        <div
          className="score-popup"
          style={{
            top: popupPos.y,
            left: popupPos.x,
            position: "absolute",
            transform: "translate(-50%, -50%)",
          }}
        >
          +{popupPoints}
        </div>
      )}
    </div>
  );
}
