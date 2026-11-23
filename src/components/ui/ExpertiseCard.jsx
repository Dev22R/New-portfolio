import React from "react";
import { motion } from "framer-motion";
import {
  Server,
  ShieldCheck,
  Database,
  Zap,
  CreditCard,
  Webhook,
  UploadCloud,
  Cpu,
  Activity,
  CloudCog,
  Check
} from "lucide-react";

const icons = {
  Server,
  ShieldCheck,
  Database,
  Zap,
  CreditCard,
  Webhook,
  UploadCloud,
  Cpu,
  Activity,
  CloudCog
};

export default function ExpertiseCard({ item, index }) {
  const Icon = icons[item.iconName] || Server;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-offset)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
              SPEC // 0{index + 1}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider bg-[var(--bg-secondary)] text-[var(--text-primary)] px-2 py-0.5 border border-[var(--border-secondary)]">
            {item.category}
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-2.5">
          {item.title}
        </h3>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6 font-sans">
          {item.explanation}
        </p>
      </div>

      <div className="pt-4 border-t border-[var(--border-secondary)] space-y-1.5 font-mono text-xs">
        {item.keyPoints.map((point, pIdx) => (
          <div key={pIdx} className="flex items-start gap-2 text-[var(--text-secondary)]">
            <span className="text-[var(--accent-primary)] font-bold">▪</span>
            <span className="leading-snug">{point}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
