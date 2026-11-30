import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, User, FolderKanban, Briefcase, Mail } from "lucide-react";

const MOBILE_TABS = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: User },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Experience", path: "/experience", icon: Briefcase },
  { name: "Contact", path: "/contact", icon: Mail }
];

/**
 * Fixed Bottom Tab Bar for mobile & tablet (< 1024px).
 * - Exactly 5 items with icon + label and >= 44x44px touch targets
 * - Safe-area inset padding for notched devices
 * - Animated active indicator using transform/opacity
 * - Automatically hides while typing in form inputs so the on-screen keyboard never overlaps it
 */
export default function BottomTabBar() {
  const location = useLocation();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const isFormField = (el) => {
      if (!el) return false;
      const tag = el.tagName?.toLowerCase();
      return tag === "input" || tag === "textarea" || tag === "select";
    };

    const handleFocusIn = (e) => {
      if (isFormField(e.target)) {
        setKeyboardOpen(true);
      }
    };

    const handleFocusOut = () => {
      setTimeout(() => {
        if (!isFormField(document.activeElement)) {
          setKeyboardOpen(false);
        }
      }, 80);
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

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-nav-mobile)] backdrop-blur-md pb-[env(safe-area-inset-bottom)] no-print"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(tab.path) ||
                (tab.path === "/experience" && location.pathname === "/skills");

          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              end={tab.path === "/"}
              className={`relative flex flex-col items-center justify-center min-w-[44px] min-h-[44px] gap-1 text-[11px] font-medium transition-colors ${
                isActive
                  ? "text-[var(--accent)] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-tab-indicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute top-0 inset-x-3 h-0.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
              )}
              <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="leading-none truncate max-w-full px-0.5">{tab.name}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
