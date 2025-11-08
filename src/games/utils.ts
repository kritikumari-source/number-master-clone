// import { CellData } from "./types";
import type { CellData } from "../../src/games/types";

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateBoard(rows: number, cols: number, startFilledRows: number): CellData[][] {
  const board: CellData[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: CellData[] = [];
    for (let c = 0; c < cols; c++) {
      const id = `${r}-${c}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
      let value: number | null = null;
      if (r < startFilledRows) {
        value = randInt(1, 9);
      }
      row.push({ id, row: r, col: c, value, matched: false, locked: false });
    }
    board.push(row);
  }
  return board;
}

export function cloneBoard(board: CellData[][]): CellData[][] {
  return board.map(row => row.map(cell => ({ ...cell })));
}

export function isMatch(a: CellData, b: CellData): boolean {
  if (a.value == null || b.value == null) return false;
  if (a.matched || b.matched) return false;
  // equal OR sum to 10
  if (a.value === b.value) return true;
  if (a.value + b.value === 10) return true;
  return false;
}

export function addRow(board: CellData[][]): CellData[][] {
  const cols = board[0].length;
  const newRowIndex = board.length - 1;
  const newRow: CellData[] = [];
  for (let c = 0; c < cols; c++) {
    const id = `${newRowIndex}-${c}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    newRow.push({ id, row: newRowIndex, col: c, value: randInt(1, 9), matched: false, locked: false });
  }
  // drop existing rows up (so top row gets removed, emulate scrolling up)
  const updated = board.slice(1).map((r, rIndex) => r.map(cell => ({ ...cell, row: rIndex })));
  updated.push(newRow);
  return updated;
}
