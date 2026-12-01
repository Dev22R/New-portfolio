import React from "react";

const BADGE_VARIANTS = {
  neutral:
    "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]",
  accent:
    "bg-[var(--accent-subtle)] text-[var(--accent)] border-[var(--accent-border)]",
  status:
    "bg-[var(--status-bg)] text-[var(--status-fg)] border-[var(--status-border)]"
};

/**
 * Reusable Badge pill for tech stack tags, status indicators, and categories.
 */
export default function Badge({
  children,
  variant = "neutral",
  className = ""
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-xs font-medium leading-snug max-w-full ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
