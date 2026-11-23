import React from "react";
import { ShieldAlert, Zap } from "lucide-react";

export default function ProjectChallenges({ project }) {
  if (!project || !project.challenges || project.challenges.length === 0) return null;

  return (
    <section className="space-y-8">
      {/* Section Subheading */}
      <div className="border-b border-[var(--border-secondary)] pb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
          [ 06 // TECHNICAL PROBLEM SOLVING ]
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          Engineering Challenges &amp; Technical Solutions
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.challenges.map((challenge, idx) => (
          <div
            key={idx}
            className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 shadow-[var(--shadow-offset)] flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center gap-2 border-b border-[var(--border-secondary)] pb-2.5 mb-3 font-mono text-xs">
                <span className="text-[var(--accent-primary)] font-bold">CHALLENGE // 0{idx + 1}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">
                {challenge.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {challenge.description}
              </p>
            </div>

            <div className="p-4 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] space-y-1">
              <span className="font-mono text-[10px] uppercase font-bold text-[var(--accent-primary)] block">
                [ ARCHITECTURAL RESOLUTION ]
              </span>
              <p className="font-sans text-xs text-[var(--text-primary)] leading-relaxed">
                {challenge.solution}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
