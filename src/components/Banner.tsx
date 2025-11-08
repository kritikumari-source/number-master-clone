import React from "react";

type Props = {
  text: string;
  show: boolean;
  type?: "amazing" | "wellDone";
};

export default function Banner({ text, show, type = "amazing" }: Props) {
  if (!show) return null;

  return (
    <div className={`banner ${type}`}>
      <div className="banner-bg" />
      {type === "wellDone" && <span className="trophy">🏆</span>}
      <span className="banner-text">{text}</span>
    </div>
  );
}
