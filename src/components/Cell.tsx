import React from "react";
import type { CellData } from "../games/types";

type Props = {
  data: CellData;
  isSelected: boolean;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
};

export default function Cell({ data, isSelected, onClick }: Props) {
  return (
    <div
      className={`cell ${isSelected ? "selected" : ""} ${
        data.matched ? "matched" : ""
      } ${data.invalid ? "invalid" : ""}`}
      data-value={data.value} // ✅ used for color in CSS
      onClick={onClick}
    >
      {data.value}
    </div>
  );
}
