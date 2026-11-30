import React from "react";

/**
 * Reusable Card surface with optional interactive hover lift.
 */
export default function Card({
  children,
  className = "",
  interactive = false,
  as: Component = "div",
  ...props
}) {
  return (
    <Component
      className={`bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] ${
        interactive
          ? "transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] hover:border-[var(--accent-border)]"
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
