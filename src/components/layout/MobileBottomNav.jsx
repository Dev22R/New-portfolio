import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, User, FolderKanban, Briefcase, Mail } from "lucide-react";

const MOBILE_TABS = [
  { label: "Home", path: "/", icon: Home, ariaLabel: "Home" },
  { label: "About", path: "/about", icon: User, ariaLabel: "About" },
  { label: "Projects", path: "/projects", icon: FolderKanban, ariaLabel: "Projects" },
  {
    label: "Skills & Exp",
    path: "/experience",
    icon: Briefcase,
    ariaLabel: "Experience & Skills"
  },
  { label: "Contact", path: "/contact", icon: Mail, ariaLabel: "Contact" }
];

/**
 * Fixed 5-item bottom tab bar for mobile & tablet (< 1024px).
 * Hides automatically when an input/textarea is focused so the virtual keyboard
 * on the Contact form never pushes the bar over form fields.
 */
export default function MobileBottomNav() {
  const location = useLocation();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const isFormControl = (el) =>
      el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT");

    const handleFocusIn = (e) => {
      if (isFormControl(e.target)) {
        setKeyboardOpen(true);
      }
    };

    const handleFocusOut = () => {
      // Delay slightly so moving focus between two inputs doesn't flicker
      setTimeout(() => {
        if (!isFormControl(document.activeElement)) {
          setKeyboardOpen(false);
        }
      }, 60);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  if (keyboardOpen) {
    return null;
  }

  const isTabActive = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/experience") {
      return location.pathname === "/experience" || location.pathname === "/skills";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-nav-mobile)] backdrop-blur-md pb-[env(safe-area-inset-bottom)] no-print"
    >
      <div className="grid grid-cols-5 items-stretch max-w-lg mx-auto">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = isTabActive(tab.path);
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              aria-label={tab.ariaLabel}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[56px] min-w-[44px] px-1 py-1.5 text-[11px] font-medium transition-colors ${
                active
                  ? "text-[var(--accent)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="bottom-tab-indicator"
                  transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  className="absolute top-0 inset-x-3 h-0.5 rounded-full bg-[var(--accent)]"
                />
              )}
              <Icon className="w-5 h-5 mb-0.5 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full leading-tight">{tab.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
