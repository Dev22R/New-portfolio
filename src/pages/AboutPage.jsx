import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Layers,
  ShieldCheck,
  ArrowRight,
  Compass,
  Check
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import { personalData } from "../data/personal";
import { fadeIn, staggerContainer } from "../animations/variants";

export default function AboutPage() {
  const engineeringPillars = [
    {
      index: "01",
      title: "Full Stack Cohesion",
      description:
        "Building seamless end-to-end architectures where client state, network contracts, and database queries align with zero friction.",
      icon: Layers
    },
    {
      index: "02",
      title: "API Design & Security",
      description:
        "Developing stateless, scalable REST APIs with JWT authentication, RBAC boundaries, rate-limiting, and sanitized payloads.",
      icon: ShieldCheck
    },
    {
      index: "03",
      title: "Data Modeling & Optimization",
      description:
        "Designing normalized schemas in MongoDB, crafting high-performance aggregation pipelines, and utilizing Redis for caching.",
      icon: Server
    },
    {
      index: "04",
      title: "Modern UI/UX Craftsmanship",
      description:
        "Crafting intuitive, responsive interfaces with React, Tailwind CSS, and Framer Motion, adhering to accessible web standards.",
      icon: Code2
    }
  ];

  return (
    <div className="w-full pb-24">
      <PageHeader
        index="01"
        badge="ABOUT ME"
        title={personalData.aboutHeading}
        subtitle="Engineering robust digital solutions with a focus on code craftsmanship, architectural clarity, and user experience."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Narrative Column */}
          <motion.div
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 space-y-6 text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed font-sans"
          >
            {personalData.aboutNarrative.map((paragraph, index) => (
              <motion.p key={index} variants={fadeIn("up", index * 0.1)}>
                {paragraph}
              </motion.p>
            ))}

            {/* Architectural Philosophy cards */}
            <motion.div
              variants={fadeIn("up", 0.35)}
              className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="p-5 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] space-y-1">
                <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block">
                  [ PHILOSOPHY // 01 ]
                </span>
                <span className="font-display font-bold text-[var(--text-primary)] text-base block">
                  Scalable & Maintainable
                </span>
                <p className="text-xs text-[var(--text-muted)] font-sans">
                  Every abstraction is purposeful, testable, and strictly self-documenting.
                </p>
              </div>

              <div className="p-5 bg-[var(--bg-card)] border-2 border-[var(--border-primary)] shadow-[var(--shadow-offset)] space-y-1">
                <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block">
                  [ PHILOSOPHY // 02 ]
                </span>
                <span className="font-display font-bold text-[var(--text-primary)] text-base block">
                  Production Delivery
                </span>
                <p className="text-xs text-[var(--text-muted)] font-sans">
                  From initial API schemas to containerized deployments and real-time event loops.
                </p>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              variants={fadeIn("up", 0.4)}
              className="pt-6 border-t border-[var(--border-secondary)] flex flex-wrap gap-3"
            >
              <Button variant="primary" size="md" icon={ArrowRight} iconPosition="right" to="/skills">
                VIEW SKILLS MATRIX
              </Button>
              <Button variant="secondary" size="md" to="/experience">
                WORK EXPERIENCE
              </Button>
            </motion.div>
          </motion.div>

          {/* Pillars Column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)] block mb-2">
              [ ENGINEERING PILLARS ]
            </span>
            {engineeringPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] hover:border-[var(--border-primary)] transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-2 mb-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      {pillar.index} // SPEC
                    </span>
                    <Icon className="w-4 h-4 text-[var(--text-muted)]" />
                  </div>
                  <h4 className="font-display font-bold text-[var(--text-primary)] text-base mb-1">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
