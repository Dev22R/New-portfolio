import React, { useState } from "react";
import {
  Download,
  MapPin,
  Mail
} from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import { personalData } from "../../data/personal";
import { experienceData } from "../../data/experience";

export default function ResumeModal({ isOpen, onClose }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownload = () => {
    if (personalData.resumeUrl && personalData.resumeUrl !== "#") {
      window.open(personalData.resumeUrl, "_blank");
    } else {
      const resumeContent = `================================================
DEVENDRA MUKATI — FULL STACK DEVELOPER & MERN ARCHITECT
Location: ${personalData.location}
Email: ${personalData.contact.email}
GitHub: ${personalData.contact.github}
LinkedIn: ${personalData.contact.linkedin}
================================================

SUMMARY:
${personalData.summary}

EXPERIENCE:
${experienceData.map(e => `${e.position} | ${e.company} (${e.startDate} - ${e.endDate})\n${e.description}\n`).join("\n")}
================================================`;

      const blob = new Blob([resumeContent], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = personalData.resumeFileName.replace(".pdf", ".txt");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Curriculum Vitae"
      subtitle="Devendra Mukati — Full Stack Web Developer & MERN Architect"
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Top actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[var(--bg-card)] border border-[var(--border-primary)]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[var(--text-primary)] text-[var(--bg-primary)] flex items-center justify-center font-mono font-bold text-xs">
              CV
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-[var(--text-primary)]">
                {personalData.resumeFileName}
              </p>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">
                UPDATED // 2026 EDITION
              </p>
            </div>
          </div>

          <Button
            variant="cobalt"
            size="sm"
            icon={Download}
            onClick={handleDownload}
          >
            {downloadSuccess ? "DOWNLOADED" : "DOWNLOAD CV [↓]"}
          </Button>
        </div>

        {/* Printable styled CV */}
        <div className="p-6 sm:p-8 bg-[var(--bg-card)] border border-[var(--border-secondary)] text-[var(--text-primary)] text-xs font-sans space-y-6 shadow-[var(--shadow-offset-stone)]">
          <div className="border-b-2 border-[var(--border-primary)] pb-4">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              DEVENDRA MUKATI
            </h1>
            <p className="font-mono text-xs text-[var(--accent-primary)] font-semibold mt-0.5">
              FULL STACK WEB DEVELOPER | MERN STACK ARCHITECT
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-[var(--text-muted)] mt-2">
              <span>LOC: {personalData.location}</span>
              <span>EMAIL: {personalData.contact.email}</span>
              <span>GITHUB: {personalData.contact.github}</span>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] font-bold mb-2">
              [ PROFESSIONAL SUMMARY ]
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed font-sans">
              {personalData.summary}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] font-bold mb-3">
              [ TECHNICAL COMPETENCIES ]
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)]">
                <strong className="block text-[var(--text-primary)] mb-1">FRONTEND ARCHITECTURE:</strong>
                <p className="text-[var(--text-muted)]">React.js, JavaScript (ES6+), Redux Toolkit, Tailwind CSS, Framer Motion</p>
              </div>
              <div className="p-3 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)]">
                <strong className="block text-[var(--text-primary)] mb-1">BACKEND & APIS:</strong>
                <p className="text-[var(--text-muted)]">Node.js, Express.js, REST APIs, JWT Auth, RBAC, Middleware Architecture</p>
              </div>
              <div className="p-3 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)]">
                <strong className="block text-[var(--text-primary)] mb-1">STORAGE & CACHING:</strong>
                <p className="text-[var(--text-muted)]">MongoDB, Mongoose, Redis In-Memory Store, Query Optimization</p>
              </div>
              <div className="p-3 bg-[var(--bg-card-subtle)] border border-[var(--border-secondary)]">
                <strong className="block text-[var(--text-primary)] mb-1">REAL-TIME & DEPLOYMENT:</strong>
                <p className="text-[var(--text-muted)]">Socket.IO, WebSockets, Razorpay Payments, Nginx, Linux, CI/CD</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] font-bold mb-3">
              [ WORK EXPERIENCE ]
            </h2>
            <div className="space-y-4">
              {experienceData.map((exp) => (
                <div key={exp.id} className="border-l-2 border-[var(--border-primary)] pl-4 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-[var(--text-primary)] font-display text-sm">{exp.position}</h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <p className="font-mono text-xs text-[var(--accent-primary)]">{exp.company} • {exp.location}</p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
