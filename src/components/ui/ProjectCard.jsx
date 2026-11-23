import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Layers,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { GithubIcon } from "../common/SocialIcons";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function ProjectCard({ project, index, onOpenCaseStudy }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="group relative rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700/80 overflow-hidden transition-all duration-300"
    >
      <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full">
        <div>
          {/* Top meta tags */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-sky-400 uppercase tracking-wider">
                {project.category}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-mono text-slate-400">
                0{index + 1}
              </span>
            </div>

            <Badge variant="primary" size="xs">
              {project.badge}
            </Badge>
          </div>

          {/* Project Title */}
          <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-sky-300 transition-colors mb-3">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-300 mb-5 leading-relaxed">
            {project.description}
          </p>

          {/* Problem Solved Callout */}
          <div className="mb-6 p-4 rounded-xl bg-slate-950/70 border border-slate-800/70 text-xs sm:text-sm text-slate-400 leading-relaxed">
            <span className="text-sky-400 font-mono font-semibold block mb-1 uppercase tracking-wider text-[11px]">
              Problem Solved:
            </span>
            {project.problemSolved}
          </div>

          {/* Key Features Bullet points */}
          <div className="mb-6 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block mb-2">
              Key Capabilities:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {project.features.slice(0, 4).map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack chips */}
          <div className="mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block mb-2">
              Built With:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950 border border-slate-800 text-slate-300 hover:border-sky-500/40 hover:text-sky-300 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => onOpenCaseStudy(project)}
            >
              Case Study
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl && project.githubUrl !== "#" ? (
              <Button
                variant="outline"
                size="sm"
                icon={GithubIcon}
                href={project.githubUrl}
                target="_blank"
              >
                Code
              </Button>
            ) : (
              <span
                className="text-xs font-mono text-slate-500 px-3 py-1.5 rounded-lg border border-slate-800/60 bg-slate-950/40"
                title="Code repository available on request"
              >
                Repo on Request
              </span>
            )}

            {project.liveUrl && project.liveUrl !== "#" ? (
              <Button
                variant="secondary"
                size="sm"
                icon={ExternalLink}
                href={project.liveUrl}
                target="_blank"
              >
                Live Demo
              </Button>
            ) : (
              <span
                className="text-xs font-mono text-slate-500 px-3 py-1.5 rounded-lg border border-slate-800/60 bg-slate-950/40"
                title="Production deployment accessible via client portal"
              >
                Client Internal
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
