import React from "react";
import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  className = "",
  to,
  href,
  target,
  rel,
  onClick,
  disabled,
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/40 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none rounded-none";

  const variants = {
    primary:
      "bg-[var(--text-primary)] hover:bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:text-white border border-[var(--border-primary)] hover:border-[var(--accent-primary)] shadow-[var(--shadow-offset-sm)] active:translate-x-0.5 active:translate-y-0.5",
    cobalt:
      "bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white border border-[var(--accent-primary)] shadow-[var(--shadow-offset-sm)] active:translate-x-0.5 active:translate-y-0.5",
    secondary:
      "bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-secondary)] hover:border-[var(--border-primary)] shadow-[var(--shadow-offset-stone)] active:translate-x-0.5 active:translate-y-0.5",
    outline:
      "bg-transparent hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--bg-primary)] border border-[var(--border-primary)] active:translate-x-0.5 active:translate-y-0.5",
    lime:
      "bg-[var(--highlight-lime)] hover:opacity-90 text-[var(--highlight-lime-text)] border border-[var(--border-primary)] shadow-[var(--shadow-offset-sm)] active:translate-x-0.5 active:translate-y-0.5",
    ghost:
      "bg-transparent hover:bg-[var(--bg-stone)]/40 text-[var(--text-primary)]"
  };

  const sizes = {
    sm: "px-3 py-2 gap-2 text-[11px]",
    md: "px-5 py-3 gap-2.5 text-xs",
    lg: "px-6 py-3.5 gap-3 text-sm"
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...props}>
        {Icon && iconPosition === "left" && <Icon className="w-3.5 h-3.5 shrink-0" />}
        <span>{children}</span>
        {Icon && iconPosition === "right" && <Icon className="w-3.5 h-3.5 shrink-0" />}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : rel}
        className={classes}
        onClick={onClick}
        {...props}
      >
        {Icon && iconPosition === "left" && <Icon className="w-3.5 h-3.5 shrink-0" />}
        <span>{children}</span>
        {Icon && iconPosition === "right" && <Icon className="w-3.5 h-3.5 shrink-0" />}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-3.5 h-3.5 shrink-0" />}
    </button>
  );
}
