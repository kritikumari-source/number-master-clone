// 
export type LevelConfig = {
  id: string;
  name: string;
  rows: number;
  cols: number;
  startFilledRows: number;
  timeLimitSec: number;
  addRowUses: number;
  targetMatches?: number;
  ruleText: string;
  description?: string;
};
export const LEVELS: LevelConfig[] = [
  {
    id: "level1",
    name: "Level 1",
    rows: 9,
    cols: 9,
    startFilledRows: 9,
    timeLimitSec: 90,
    addRowUses: 2,
    targetMatches: 10,
    ruleText: "CROSS OUT SAME NUMBERS", // 👈 text under grid
  },
  {
     id: "level2",
    name: "Level 2",
    rows: 9,
    cols: 9,
    startFilledRows: 9,
    timeLimitSec: 90,
    addRowUses: 2,
    targetMatches: 10,
    ruleText: "FIND SUMS OF 10",
  },
  {
     id: "level3",
    name: "Level 3",
    rows: 9,
    cols: 9,
    startFilledRows: 9,
    timeLimitSec: 90,
    addRowUses: 2,
    targetMatches: 10,
    ruleText: "TRAIN YOUR BRAIN!",
  },
];
