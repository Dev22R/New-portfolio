import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, BookOpen, Award } from "lucide-react";

export default function EducationTimeline({ educationList }) {
  return (
    <div className="space-y-8">
      {educationList.map((edu, index) => (
        <motion.div
          key={edu.id}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--border-secondary)] pb-4 mb-4">
            <div>
              <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
                ACADEMIA // 0{index + 1}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {edu.degree}
              </h3>
            </div>
            <span className="font-mono text-xs bg-[var(--text-primary)] text-[var(--text-inverse)] px-3 py-1 font-semibold w-fit">
              {edu.startYear} – {edu.endYear}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)] mb-5">
            <span className="font-bold text-[var(--text-primary)]">{edu.institution}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              {edu.location}
            </span>
          </div>

          {/* Coursework */}
          <div className="mb-6">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold mb-3">
              [ CORE COMPUTER SCIENCE FOUNDATIONS ]
            </h4>
            <div className="flex flex-wrap gap-2">
              {edu.coursework.map((course, cIdx) => (
                <span
                  key={cIdx}
                  className="font-mono text-xs px-3 py-1 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] text-[var(--text-primary)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="pt-4 border-t border-[var(--border-secondary)]">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold mb-2">
              [ HIGHLIGHTS & ACHIEVEMENTS ]
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] font-sans">
              {edu.achievements.map((ach, aIdx) => (
                <li key={aIdx} className="flex items-start gap-2">
                  <span className="font-mono text-[var(--accent-primary)] font-bold">▪</span>
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
