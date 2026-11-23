import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Server,
  Database,
  Radio,
  Wrench,
  CloudCog,
  Sparkles
} from "lucide-react";
import Badge from "../common/Badge";

const categoryIcons = {
  frontend: Code,
  backend: Server,
  database: Database,
  realtime: Radio,
  tools: Wrench,
  devops: CloudCog
};

export default function SkillCard({ category, index }) {
  const Icon = categoryIcons[category.id] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.1 }}
      className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-offset)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-secondary)] pb-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[var(--text-primary)] text-[var(--bg-primary)] flex items-center justify-center font-mono text-xs font-bold">
              0{index + 1}
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {category.title}
              </h3>
              <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                {category.skills.length} Technical Competencies
              </span>
            </div>
          </div>
          <Icon className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-5 leading-relaxed font-sans">
          {category.description}
        </p>

        {/* Skills List */}
        <div className="space-y-2">
          {category.skills.map((skill) => (
            <div
              key={skill.name}
              className="p-2.5 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 font-mono text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent-primary)] font-bold">▪</span>
                <span className="font-semibold text-[var(--text-primary)]">{skill.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {skill.focus && (
                  <span className="text-[11px] text-[var(--text-muted)] truncate max-w-[240px] hidden sm:inline">
                    {skill.focus}
                  </span>
                )}
                <span className="text-[10px] px-2 py-0.5 bg-[var(--bg-card)] border border-[var(--border-secondary)] text-[var(--text-primary)] font-medium shrink-0">
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
