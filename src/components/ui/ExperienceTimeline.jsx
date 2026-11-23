import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Check } from "lucide-react";

export default function ExperienceTimeline({ experiences }) {
  return (
    <div className="space-y-8 sm:space-y-10">
      {experiences.map((exp, index) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)]"
        >
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--border-secondary)] pb-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                  ENTRY // 0{index + 1}
                </span>
                <span className="font-mono text-[10px] uppercase bg-[var(--bg-secondary)] text-[var(--text-primary)] px-2 py-0.5 border border-[var(--border-secondary)]">
                  {exp.employmentType}
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {exp.position}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold bg-[var(--text-primary)] text-[var(--text-inverse)] px-3 py-1">
                {exp.startDate} – {exp.endDate}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)] mb-4">
            <span className="font-bold text-[var(--text-primary)]">{exp.company}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              {exp.location}
            </span>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 font-sans">
            {exp.description}
          </p>

          {/* Key Deliverables */}
          <div className="mb-6 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold">
              [ KEY ENGINEERING RESPONSIBILITIES ]
            </h4>
            <div className="space-y-2 pt-1">
              {exp.responsibilities.map((resp, rIdx) => (
                <div key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                  <span className="font-mono text-[var(--accent-primary)] font-bold mt-0.5">▪</span>
                  <span>{resp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="pt-4 border-t border-[var(--border-secondary)]">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-2">
              TECHNOLOGIES & TOOLCHAIN:
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
