import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Mail,
  Code2,
  Server,
  Layers,
  Sparkles,
  ArrowUpRight,
  Check,
  Terminal,
  Activity
} from "lucide-react";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import CodeWorkspace from "../components/ui/CodeWorkspace";
import FeaturedSystemsSection from "../components/ui/FeaturedSystemsSection";
import { personalData } from "../data/personal";
import { projectsData } from "../data/projects";
import { skillCategories } from "../data/skills";
import { fadeIn, staggerContainer } from "../animations/variants";

export default function Home() {
  const { onOpenResume } = useOutletContext();
  const featuredProjects = projectsData.slice(0, 2);

  return (
    <div className="w-full">
      {/* 1. EDITORIAL ASYMMETRIC HERO SECTION */}
      <section className="relative border-b border-[var(--border-secondary)] pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Technical Ticker Eyebrow */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--border-secondary)] py-2 font-mono text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--highlight-lime)] border border-[var(--border-primary)]" />
              <span className="font-semibold text-[var(--text-primary)]">SYS // STATUS:</span>
              <span>{personalData.status}</span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <span>DESIGNING • DEVELOPING • DEPLOYING</span>
              <span>//</span>
              <span>LOCATION: INDIA</span>
            </div>
            <div className="text-[11px] font-bold text-[var(--accent-primary)]">
              [ MERN STACK ARCHITECTURE ]
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Asymmetric Headline & Intro Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
            {/* Massive Editorial Headline */}
            <motion.div
              variants={fadeIn("up", 0.05)}
              initial="hidden"
              animate="show"
              className="lg:col-span-8"
            >
              <div className="font-mono text-xs text-[var(--accent-primary)] font-bold uppercase tracking-wider mb-2">
                // DEVENDRA MUKATI — FULL STACK DEVELOPER
              </div>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.02] sm:leading-[0.98] uppercase">
                Building <span className="text-[var(--accent-primary)]">Digital</span> Experiences <br className="hidden sm:inline" />
                Through Code.
              </h1>
            </motion.div>

            {/* Editorial Metadata Sidebar */}
            <motion.div
              variants={fadeIn("up", 0.15)}
              initial="hidden"
              animate="show"
              className="lg:col-span-4 bg-[var(--bg-card)] border border-[var(--border-secondary)] p-6 shadow-[var(--shadow-offset-stone)]"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] block mb-3">
                [ ENGINEER PROFILE // SPEC ]
              </span>
              <p className="text-sm font-sans text-[var(--text-secondary)] leading-relaxed mb-4">
                Full Stack Web Developer specialized in architecting scalable backend APIs, reactive frontend states, and production MERN applications.
              </p>
              <div className="border-t border-[var(--border-secondary)] pt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
                <span className="bg-[var(--bg-secondary)] px-2 py-0.5 border border-[var(--border-secondary)] text-[var(--text-primary)]">#React.js</span>
                <span className="bg-[var(--bg-secondary)] px-2 py-0.5 border border-[var(--border-secondary)] text-[var(--text-primary)]">#Node.js</span>
                <span className="bg-[var(--bg-secondary)] px-2 py-0.5 border border-[var(--border-secondary)] text-[var(--text-primary)]">#Express</span>
                <span className="bg-[var(--bg-secondary)] px-2 py-0.5 border border-[var(--border-secondary)] text-[var(--text-primary)]">#MongoDB</span>
                <span className="bg-[var(--bg-secondary)] px-2 py-0.5 border border-[var(--border-secondary)] text-[var(--text-primary)]">#Socket.IO</span>
              </div>
            </motion.div>
          </div>

          {/* Action Row & Interactive Code Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* CTA Buttons */}
            <motion.div
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              className="lg:col-span-5 space-y-6"
            >
              <p className="text-base sm:text-lg text-[var(--text-secondary)] font-sans leading-relaxed">
                Transforming complex business logic into dependable, scalable web platforms with clean code standards and measurable reliability.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                  to="/projects"
                >
                  EXPLORE ARCHIVE
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  icon={FileDown}
                  onClick={onOpenResume}
                >
                  RESUME.PDF
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  icon={Mail}
                  to="/contact"
                >
                  GET IN TOUCH
                </Button>
              </div>

              {/* Technical Identity Monogram */}
              <div className="p-4 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] font-mono text-xs space-y-1.5">
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>DISCIPLINE:</span>
                  <span className="font-bold text-[var(--text-primary)]">FULL STACK MERN</span>
                </div>
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>METHODOLOGY:</span>
                  <span className="font-bold text-[var(--text-primary)]">ATOMIC ARCHITECTURE</span>
                </div>
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>DEPLOYMENT:</span>
                  <span className="font-bold text-[var(--text-primary)]">LINUX • VPS • NGINX</span>
                </div>
              </div>
            </motion.div>

            {/* Interactive Code Workspace (Dark Technical Module) */}
            <motion.div
              variants={fadeIn("left", 0.2)}
              initial="hidden"
              animate="show"
              className="lg:col-span-7"
            >
              <CodeWorkspace />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT // ARCHITECTURAL PILLARS PREVIEW */}
      <section className="relative py-20 border-b border-[var(--border-secondary)] bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block">
                [ 01 // PRINCIPLES ]
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                More Than Just Writing Code.
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-sans">
                I approach software development as a balance of systems architecture, clear communication, and elegant user experience.
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                Every API endpoint is designed with contract precision, every React component with strict state isolation, and every database query with indexing efficiency.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-[var(--accent-primary)] hover:text-[var(--text-primary)] group transition-colors"
                >
                  <span>READ FULL ENGINEERING MANIFESTO</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* 4 Pillars Swiss Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2">
                <span className="font-mono text-xs text-[var(--accent-primary)] font-bold">01 / COHESION</span>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">Full Stack Cohesion</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Seamless data flow from frontend UI state to API gateways down to MongoDB aggregation pipelines.
                </p>
              </div>

              <div className="p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2">
                <span className="font-mono text-xs text-[var(--accent-primary)] font-bold">02 / SECURITY</span>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">API Design & Auth</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Strict JWT authorization, refresh token rotation, and granular Role-Based Access Control (RBAC).
                </p>
              </div>

              <div className="p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2">
                <span className="font-mono text-xs text-[var(--accent-primary)] font-bold">03 / STREAMING</span>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">Real-Time Protocols</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Socket.IO room orchestration and WebRTC media streams with heartbeat fault tolerance.
                </p>
              </div>

              <div className="p-5 bg-[var(--bg-card)] border border-[var(--border-secondary)] space-y-2">
                <span className="font-mono text-xs text-[var(--accent-primary)] font-bold">04 / PERFORMANCE</span>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">Speed & Scalability</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Redis in-memory caching layers, atomic MongoDB transactions, and sub-100ms response targets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED PRODUCTION SYSTEMS SHOWCASE */}
      <FeaturedSystemsSection projects={featuredProjects} />

      {/* 4. TECHNICAL SKILLS PREVIEW (2 CARDS PER ROW) */}
      <section className="relative py-20 border-b border-[var(--border-secondary)] bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12 border-b border-[var(--border-secondary)] pb-6">
            <div>
              <span className="font-mono text-xs font-bold text-[var(--accent-primary)] block mb-1">
                [ 03 // SPECIFICATIONS ]
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Engineered Across the Entire Stack
              </h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              to="/skills"
            >
              FULL SKILL MATRIX
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {skillCategories.slice(0, 4).map((category) => (
              <div
                key={category.id}
                className="bg-[var(--bg-card)] border border-[var(--border-secondary)] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-secondary)] pb-2 mb-3">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <span className="font-mono text-[10px] bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] px-2 py-0.5 text-[var(--text-muted)]">
                      {category.skills.length} COMPETENCIES
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4 font-sans">
                    {category.description}
                  </p>

                  <div className="space-y-1.5 mb-4">
                    {category.skills.slice(0, 4).map((s) => (
                      <div
                        key={s.name}
                        className="flex items-center justify-between p-2 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)] text-xs font-mono"
                      >
                        <span className="font-medium text-[var(--text-primary)]">{s.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[var(--bg-secondary)] text-[var(--accent-primary)] font-semibold">
                          {s.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/skills"
                  className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] hover:text-[var(--text-primary)] flex items-center gap-1 font-bold pt-2 border-t border-[var(--border-secondary)]"
                >
                  <span>VIEW ALL COMPETENCIES</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="relative py-20 bg-[var(--bg-stone)] border-t border-[var(--border-secondary)] text-[var(--text-primary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-xs text-[var(--accent-primary)] font-bold uppercase tracking-widest block mb-3">
            [ CONTACT // COLLABORATION ]
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Have an Idea? Let's Build Something Together.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed mb-8 font-sans">
            Available for full-time engineering roles, technical consultations, and high-impact full stack web applications.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="lime"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              to="/contact"
            >
              START A CONVERSATION
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={FileDown}
              onClick={onOpenResume}
            >
              DOWNLOAD RESUME
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
