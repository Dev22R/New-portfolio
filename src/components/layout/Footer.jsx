import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../common/SocialIcons";
import ThemeToggle from "../common/ThemeToggle";
import { personalData } from "../../data/personal";
import { NAV_LINKS } from "./Navbar";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--footer-bg)] border-t border-[var(--border-secondary)] text-[var(--text-primary)] text-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Top Swiss Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[var(--border-secondary)]">
          {/* Identity & Technical Stance */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                DEVENDRA MUKATI
              </span>
              <span className="font-mono text-[10px] bg-[var(--highlight-lime)] text-[var(--highlight-lime-text)] px-2 py-0.5 border border-[var(--border-primary)] font-semibold">
                SYS.ENG
              </span>
            </div>

            <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-sm font-sans">
              Full Stack Web Developer & MERN Architect. Designing, developing, and deploying resilient production web applications and scalable REST API architectures.
            </p>

            <div className="pt-2 font-mono text-xs text-[var(--text-muted)] space-y-1">
              <p>LOCATION: INDIA // IST (UTC+5:30)</p>
              <p>STATUS: OPEN FOR HIGH-IMPACT ROLES</p>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 bg-[var(--bg-card)] border border-[var(--border-primary)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-[2px_2px_0px_var(--border-primary)] active:translate-x-0.5 active:translate-y-0.5"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 bg-[var(--bg-card)] border border-[var(--border-primary)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-[2px_2px_0px_var(--border-primary)] active:translate-x-0.5 active:translate-y-0.5"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalData.contact.email}`}
                aria-label="Email"
                className="w-9 h-9 bg-[var(--bg-card)] border border-[var(--border-primary)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-[2px_2px_0px_var(--border-primary)] active:translate-x-0.5 active:translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Site Navigation Index */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold mb-4">
              [ DIRECTORY // ARCHIVE ]
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors py-1 flex items-center gap-1.5"
                >
                  <span className="text-[var(--text-muted)]">{link.index}</span>
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Technical Specs & Footer Theme Toggle */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold mb-4">
              [ THEME & PREFERENCES ]
            </h4>

            {/* Global Theme Switcher inside Footer */}
            <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2 mb-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                ACTIVE SYSTEM THEME:
              </span>
              <ThemeToggle compact={false} className="w-full justify-between" />
            </div>

            <ul className="text-xs font-mono text-[var(--text-secondary)] space-y-2">
              <li className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-1">
                <span className="text-[var(--text-muted)]">FRONTEND:</span>
                <span className="font-semibold text-[var(--text-primary)]">REACT 19 + VITE</span>
              </li>
              <li className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-1">
                <span className="text-[var(--text-muted)]">BACKEND:</span>
                <span className="font-semibold text-[var(--text-primary)]">NODE + EXPRESS</span>
              </li>
              <li className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-1">
                <span className="text-[var(--text-muted)]">STORAGE:</span>
                <span className="font-semibold text-[var(--text-primary)]">MONGODB + REDIS</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div>
            <span>© {currentYear} DEVENDRA MUKATI. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">DUAL-ENGINE SYSTEM V2.5</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-primary)] border-b border-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors pb-0.5 cursor-pointer font-bold"
            >
              <span>TOP</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
