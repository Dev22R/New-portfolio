import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
  Sparkles,
  Layers,
  Terminal,
  Code
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/common/SocialIcons";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import CodeWorkspace from "../components/ui/CodeWorkspace";
import { personalData } from "../data/personal";
import { siteConfig } from "../data/portfolio";
import { fadeIn, staggerContainer } from "../animations/variants";
import { fetchPortfolioStatus } from "../store/slices/statusSlice";

export default function Hero({ onOpenResume }) {
  const dispatch = useDispatch();
  const { currentCompany, currentRole, openToWork, openToWorkText, fetched, loading } =
    useSelector((state) => state.status);

  useEffect(() => {
    if (!fetched && !loading && siteConfig.apiUrl) {
      dispatch(fetchPortfolioStatus());
    }
  }, [dispatch, fetched, loading]);

  const roleSummary =
    currentRole && currentCompany
      ? `${currentRole} @ ${currentCompany}`
      : currentRole || currentCompany || "";

  const statusText = openToWork
    ? currentRole && currentCompany && !openToWorkText.includes(currentCompany)
      ? `${currentRole} @ ${currentCompany} · ${openToWorkText}`
      : openToWorkText || personalData.status
    : roleSummary;

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-32 flex items-center overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Column */}
          <motion.div
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status & Location Pill */}
            <motion.div
              variants={fadeIn("down", 0.1)}
              className="flex flex-wrap items-center gap-2 mb-6"
            >
              {openToWork ? (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>{statusText}</span>
                </div>
              ) : roleSummary ? (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono">
                  <span>{roleSummary}</span>
                </div>
              ) : null}

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{personalData.location}</span>
              </div>
            </motion.div>

            {/* Sub-identity tag */}
            <motion.div variants={fadeIn("up", 0.15)} className="mb-2">
              <span className="text-sm sm:text-base font-mono font-medium text-sky-400">
                Hi, I'm{" "}
                <span className="text-white font-bold">{personalData.name}</span>
              </span>
              <span className="text-slate-500 mx-2">—</span>
              <span className="text-xs sm:text-sm font-mono text-slate-400">
                {personalData.role}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeIn("up", 0.2)}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
            >
              Building Digital Experiences{" "}
              <span className="gradient-accent">Through Code.</span>
            </motion.h1>

            {/* Supporting paragraph */}
            <motion.p
              variants={fadeIn("up", 0.25)}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-8"
            >
              {personalData.supportingHeading}
            </motion.p>

            {/* Identities / pills */}
            <motion.div
              variants={fadeIn("up", 0.3)}
              className="flex flex-wrap gap-2 mb-8"
            >
              {personalData.identities.map((identity) => (
                <span
                  key={identity}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900/90 border border-slate-800 text-slate-300"
                >
                  #{identity}
                </span>
              ))}
            </motion.div>

            {/* CTA Action Buttons */}
            <motion.div
              variants={fadeIn("up", 0.35)}
              className="flex flex-wrap items-center gap-3 mb-10 w-full sm:w-auto"
            >
              <Button
                variant="primary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
                onClick={scrollToProjects}
                className="w-full sm:w-auto"
              >
                View My Projects
              </Button>

              <Button
                variant="secondary"
                size="md"
                icon={FileDown}
                onClick={onOpenResume}
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>

              <Button
                variant="outline"
                size="md"
                icon={Mail}
                onClick={scrollToContact}
                className="w-full sm:w-auto"
              >
                Let's Connect
              </Button>
            </motion.div>

            {/* Social Links Bar */}
            <motion.div
              variants={fadeIn("up", 0.4)}
              className="flex items-center gap-3 pt-4 border-t border-slate-800/80 w-full"
            >
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-2">
                Connect:
              </span>
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.contact.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter Profile"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.contact.email}`}
                aria-label="Email Devendra"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual Column — Interactive Code Workspace */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            animate="show"
            className="lg:col-span-5 w-full"
          >
            <CodeWorkspace />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
