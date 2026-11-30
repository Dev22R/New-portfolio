import React from "react";
import { Link } from "react-router-dom";

const VARIANTS = {
  primary:
    "bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] border border-transparent shadow-[var(--shadow-sm)]",
  secondary:
    "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]",
  outline:
    "bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-strong)]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent"
};

const SIZES = {
  sm: "px-3.5 py-2 text-xs min-h-[36px] gap-1.5",
  md: "px-5 py-2.5 text-sm min-h-[44px] gap-2",
  lg: "px-6 py-3 text-base min-h-[48px] gap-2.5"
};

/**
 * Reusable Button primitive supporting internal links, external links, downloads, and click handlers.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  to,
  href,
  download,
  className = "",
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center font-medium rounded-[var(--radius-md)] transition-transform duration-150 active:scale-[0.98] cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
        className={baseClasses}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={baseClasses} {...props}>
      {content}
    </button>
  );
}
