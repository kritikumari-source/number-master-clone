type Props = {
  timeLeft: number;
  addUses: number;
  matches: number;
  running: boolean;
  levelName: string;
  onAddRow: () => void;
  onExit: () => void;
};

export default function HUD({ timeLeft, addUses, matches, running, levelName, onAddRow, onExit }: Props) {
  return (
    <div className="game-info">
      <div>🌙 {levelName}</div>
      <div>⏱️ {timeLeft}s</div>
      <div>⭐ Matches: {matches}</div>
      <button className="add-row-btn" onClick={onAddRow}>+ Add Row ({addUses})</button>
      <button className="add-row-btn" onClick={onExit}>Exit</button>
    </div>
  );
}

