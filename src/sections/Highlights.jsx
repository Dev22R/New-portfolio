import React from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Boxes,
  Shield,
  Layout,
  Database,
  Radio,
  Code2,
  Sparkles
} from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";
import { professionalHighlights } from "../data/highlights";

const iconMap = {
  Layers,
  Boxes,
  Shield,
  Layout,
  Database,
  Radio,
  Code2,
  Sparkles
};

export default function Highlights() {
  return (
    <section id="highlights" className="relative py-24 sm:py-32 overflow-hidden bg-slate-950/40">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Core Competencies"
          title="Professional Highlights & Strengths"
          subtitle="Meaningful engineering capabilities focused on delivering dependable, maintainable, and modern software."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {professionalHighlights.map((item, index) => {
            const Icon = iconMap[item.iconName] || Layers;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
                className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-sky-500/30 hover:bg-slate-900/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4 group-hover:scale-105 group-hover:bg-sky-500/20 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors mb-1">
                    {item.title}
                  </h3>

                  <p className="text-xs font-mono text-sky-400/80 mb-3">
                    {item.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
