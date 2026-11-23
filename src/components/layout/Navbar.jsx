import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, FileDown } from "lucide-react";
import Button from "../common/Button";
import ThemeToggle from "../common/ThemeToggle";

export const NAV_LINKS = [
  { name: "Home", path: "/", index: "01" },
  { name: "About", path: "/about", index: "02" },
  { name: "Skills", path: "/skills", index: "03" },
  { name: "Experience", path: "/experience", index: "04" },
  { name: "Projects", path: "/projects", index: "05" },
  { name: "Expertise", path: "/expertise", index: "06" },
  { name: "Education", path: "/education", index: "07" },
  { name: "GitHub", path: "/github", index: "08" },
  { name: "Contact", path: "/contact", index: "09" }
];

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? "bg-[var(--header-bg)] backdrop-blur-md border-[var(--border-secondary)] shadow-sm py-2.5 sm:py-3"
            : "bg-[var(--header-bg)] backdrop-blur-sm border-[var(--border-secondary)] py-3 sm:py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Monogram */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base sm:text-xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
                DEVENDRA MUKATI
              </span>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-widest bg-[var(--text-primary)] text-[var(--bg-primary)] px-1.5 py-0.5">
                FULL STACK
              </span>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] pl-2 border-l border-[var(--border-secondary)] hidden md:flex">
              <span className="w-2 h-2 rounded-full bg-[var(--highlight-lime)] border border-[var(--border-primary)]" />
              AVAILABLE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `font-mono text-xs uppercase tracking-wider transition-all duration-150 py-1 relative ${
                    isActive
                      ? "text-[var(--accent-primary)] font-bold border-b-2 border-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`
                }
              >
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Actions & Theme Switcher */}
          <div className="flex items-center gap-2.5">
            {/* Global Theme Toggle */}
            <ThemeToggle compact={true} />

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider bg-[var(--bg-card)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--bg-primary)] border border-[var(--border-primary)] transition-colors shadow-[2px_2px_0px_var(--border-primary)] cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>RESUME</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 text-[var(--text-primary)] hover:bg-[var(--bg-stone)]/40 border border-[var(--border-secondary)] transition-colors focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[57px] z-30 xl:hidden px-4 pt-4 pb-8 bg-[var(--bg-primary)] border-b-2 border-[var(--border-primary)] shadow-2xl max-h-[calc(100vh-60px)] overflow-y-auto"
          >
            {/* Mobile Theme Toggle bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-secondary)]">
              <span className="font-mono text-xs uppercase text-[var(--text-muted)]">THEME PREFERENCE:</span>
              <ThemeToggle compact={false} />
            </div>

            <div className="flex flex-col space-y-1 divide-y divide-[var(--border-secondary)]">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3 px-2 font-mono text-sm tracking-wider uppercase transition-colors ${
                      isActive
                        ? "text-[var(--accent-primary)] font-bold bg-[var(--accent-subtle)] pl-4"
                        : "text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:pl-3"
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[11px] text-[var(--text-muted)]">[{link.index}]</span>
                    <span>{link.name}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
                </NavLink>
              ))}

              <div className="pt-4 mt-2">
                <Button
                  variant="cobalt"
                  size="md"
                  icon={FileDown}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full justify-center"
                >
                  DOWNLOAD RESUME
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
