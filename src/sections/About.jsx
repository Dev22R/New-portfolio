import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Layers,
  ShieldCheck,
  Zap,
  Cpu,
  Compass,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";
import { personalData } from "../data/personal";
import { fadeIn, staggerContainer } from "../animations/variants";

export default function About() {
  const engineeringPillars = [
    {
      title: "Full Stack Cohesion",
      description:
        "Building seamless end-to-end architectures where client state, network contracts, and database queries align with zero friction.",
      icon: Layers
    },
    {
      title: "API Design & Security",
      description:
        "Developing stateless, scalable REST APIs with JWT authentication, RBAC boundaries, rate-limiting, and sanitized payloads.",
      icon: ShieldCheck
    },
    {
      title: "Data Modeling & Optimization",
      description:
        "Designing normalized schemas in MongoDB, crafting high-performance aggregation pipelines, and utilizing Redis for caching.",
      icon: Server
    },
    {
      title: "Modern UI/UX Craftsmanship",
      description:
        "Crafting intuitive, responsive interfaces with React, Tailwind CSS, and Framer Motion, adhering to accessible web standards.",
      icon: Code2
    }
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="About Me"
          title={personalData.aboutHeading}
          subtitle="Engineering robust digital solutions with a focus on code craftsmanship, architectural clarity, and user experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Narrative Column */}
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            {personalData.aboutNarrative.map((paragraph, index) => (
              <motion.p key={index} variants={fadeIn("up", index * 0.1)}>
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              variants={fadeIn("up", 0.4)}
              className="pt-4 flex flex-wrap gap-3"
            >
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3 flex-1 min-w-[200px]">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                    Core Philosophy
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Scalable, Clean & Maintainable
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3 flex-1 min-w-[200px]">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                    Delivery Focus
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Production-Ready Solutions
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Pillars Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {engineeringPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-sky-500/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-white text-sm sm:text-base">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-11">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
