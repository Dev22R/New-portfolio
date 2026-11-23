import React from "react";

export default function Card({
  children,
  className = "",
  hover = true,
  glow = false,
  onClick
}) {
  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-6 ${
        hover ? "glass-panel-hover" : ""
      } ${glow ? "glow-blue" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
