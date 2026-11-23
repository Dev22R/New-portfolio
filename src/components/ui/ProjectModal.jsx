import React from "react";
import {
  ExternalLink,
  CheckCircle2,
  Server,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import { GithubIcon } from "../common/SocialIcons";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project.title}
      subtitle={`${project.category} • Full Stack Architectural Breakdown`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-8">
        {/* Top summary box */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Project Overview
            </span>
            <Badge variant="primary" size="xs">
              {project.badge}
            </Badge>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* My Contribution */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-2.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-400" />
            Engineering Role & Responsibilities
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            {project.myContribution}
          </p>
        </div>

        {/* System Architecture Breakdown */}
        {project.caseStudy && project.caseStudy.architecture && (
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              Multi-Tier System Architecture
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.caseStudy.architecture.map((layer, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-800"
                >
                  <span className="text-xs font-mono font-semibold text-white block mb-1">
                    {layer.layer}
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {layer.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Features */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Production Capabilities & Deliverables
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.features.map((feat, fIdx) => (
              <div
                key={fIdx}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/40 border border-slate-800/60 text-xs text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Challenges & Outcomes */}
        {project.caseStudy && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.caseStudy.keyChallenges && (
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block mb-2">
                  Technical Challenges Overcome
                </span>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {project.caseStudy.keyChallenges.map((ch, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.caseStudy.outcomes && (
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-2">
                  Key Outcomes & Reliability
                </span>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {project.caseStudy.outcomes.map((out, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Links Footer */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.githubUrl && project.githubUrl !== "#" ? (
              <Button
                variant="outline"
                size="sm"
                icon={GithubIcon}
                href={project.githubUrl}
                target="_blank"
              >
                Source Code
              </Button>
            ) : (
              <span className="text-xs font-mono text-slate-500">
                Repository access available upon request
              </span>
            )}

            {project.liveUrl && project.liveUrl !== "#" && (
              <Button
                variant="primary"
                size="sm"
                icon={ExternalLink}
                href={project.liveUrl}
                target="_blank"
              >
                Live Application
              </Button>
            )}
          </div>

          <Button variant="ghost" size="sm" onClick={onClose}>
            Close Case Study
          </Button>
        </div>
      </div>
    </Modal>
  );
}
