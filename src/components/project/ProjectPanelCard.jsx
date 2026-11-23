import React from "react";
import { ExternalLink, Check, AlertCircle, Shield } from "lucide-react";

export default function ProjectPanelCard({ panel, index = 1 }) {
  if (!panel) return null;

  return (
    <div className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-offset)] group transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        {/* Panel Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-secondary)] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
              PANEL // 0{index}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider bg-[var(--bg-secondary)] text-[var(--text-primary)] px-2 py-0.5 border border-[var(--border-secondary)]">
              {panel.badge || "PANEL"}
            </span>
          </div>

          {/* Verification indicator */}
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            {panel.isVerified ? (
              <span className="flex items-center gap-1 text-[var(--highlight-lime-text)] bg-[var(--highlight-lime)] px-2 py-0.5 font-semibold">
                <Check className="w-3 h-3" />
                VERIFIED LIVE
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[var(--text-muted)] bg-[var(--bg-card-subtle)] px-2 py-0.5 border border-[var(--border-secondary)]">
                <AlertCircle className="w-3 h-3 text-[var(--accent-primary)]" />
                TARGET DEPLOYMENT
              </span>
            )}
          </div>
        </div>

        {/* Panel Title & Scope */}
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1">
          {panel.name}
        </h3>
        <p className="font-mono text-xs text-[var(--accent-primary)] font-semibold mb-3">
          ROLE: {panel.role}
        </p>

        <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
          {panel.description}
        </p>

        {/* Capabilities Checklist */}
        {panel.capabilities && (
          <div className="space-y-1.5 mb-6 pt-3 border-t border-[var(--border-secondary)]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-bold block mb-2">
              [ PANEL RESPONSIBILITIES &amp; CAPABILITIES ]
            </span>
            {panel.capabilities.map((cap, cIdx) => (
              <div key={cIdx} className="flex items-start gap-2 text-xs font-sans text-[var(--text-secondary)]">
                <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                <span className="leading-snug">{cap}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* External Link Action Bar */}
      <div className="pt-4 border-t border-[var(--border-secondary)]">
        <a
          href={panel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between p-2.5 bg-[var(--bg-card-subtle)] hover:bg-[var(--accent-primary)] text-[var(--text-primary)] hover:text-white border border-[var(--border-primary)] transition-colors font-mono text-xs font-bold group/link"
        >
          <span className="truncate pr-2">{panel.url.replace("https://", "")}</span>
          <ExternalLink className="w-4 h-4 shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
