import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import ThemeToggle from "../common/ThemeToggle";
import Button from "../ui/Button";
import { personalData } from "../../data/portfolio";

export const DESKTOP_NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Experience & Skills", path: "/experience" },
  { label: "Contact", path: "/contact" }
];

export default function Navbar() {
  const location = useLocation();

  const isPathActive = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/experience") {
      return location.pathname === "/experience" || location.pathname === "/skills";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo / Name */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--text-primary)] font-mono text-xs font-bold text-[var(--bg-primary)]">
            {personalData.initials}
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight">
            {personalData.name}
          </span>
        </Link>

        {/* Desktop Navigation (>= 1024px) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const active = isPathActive(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                aria-current={active ? "page" : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  active
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/60"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="desktop-nav-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-[var(--accent)] rounded-full"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden lg:block">
            <Button
              to="/resume"
              variant="primary"
              size="sm"
              icon={FileText}
            >
              View Resume
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
