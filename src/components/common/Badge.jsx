import React from "react";

export default function Badge({
  children,
  variant = "default",
  size = "sm",
  className = ""
}) {
  const variants = {
    default: "bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-secondary)]",
    cobalt: "bg-[var(--accent-subtle)] text-[var(--accent-primary)] border-[var(--accent-border)]",
    lime: "bg-[var(--highlight-lime)] text-[var(--highlight-lime-text)] border-[var(--border-primary)] font-semibold",
    stone: "bg-[var(--bg-stone)]/50 text-[var(--text-primary)] border-[var(--border-secondary)]",
    graphite: "bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--border-primary)]",
    mist: "bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-secondary)]"
  };

  const sizes = {
    xs: "px-2 py-0.5 text-[10px]",
    sm: "px-2.5 py-1 text-[11px]",
    md: "px-3 py-1 text-xs"
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono uppercase tracking-wider border transition-colors ${variants[variant] || variants.default} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
}
