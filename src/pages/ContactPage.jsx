import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Clock,
  Copy,
  Check
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/common/SocialIcons";
import PageHeader from "../components/common/PageHeader";
import ContactForm from "../components/ui/ContactForm";
import { personalData } from "../data/personal";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full pb-24">
      <PageHeader
        index="08"
        badge="GET IN TOUCH"
        title="Have an Idea? Let's Build Something Together."
        subtitle="Open for full-time engineering roles, technical consultations, and high-impact full stack web applications."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)] space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)] font-bold block mb-2">
                  [ DIRECT INTAKE CHANNEL ]
                </span>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
                  Let's talk about your next project.
                </h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                  Whether you have an open Full Stack role, require an MVP engineered from scratch, or need an existing MERN system scaled, I'd love to connect.
                </p>
              </div>

              {/* Email direct copy card */}
              <div className="p-4 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] flex items-center justify-between gap-3 font-mono">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 bg-[var(--text-primary)] text-[var(--text-inverse)] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] uppercase text-[var(--text-muted)] block">
                      EMAIL REGISTRY
                    </span>
                    <a
                      href={`mailto:${personalData.contact.email}`}
                      className="text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors truncate block"
                    >
                      {personalData.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 border border-[var(--border-primary)] bg-[var(--bg-card)] hover:bg-[var(--text-primary)] hover:text-[var(--text-inverse)] text-[var(--text-primary)] transition-colors cursor-pointer shrink-0 font-mono text-xs"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[var(--accent-primary)]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location & Timezone */}
              <div className="space-y-2 pt-2 text-xs font-mono text-[var(--text-muted)]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>LOCATION: {personalData.contact.locationText}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>TIMEZONE: {personalData.contact.workingHours}</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[var(--border-secondary)]">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold block mb-3">
                  [ VERIFIED PROFILES ]
                </span>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  <a
                    href={personalData.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-[var(--shadow-offset-sm)]"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LINKEDIN</span>
                  </a>
                  <a
                    href={personalData.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-[var(--shadow-offset-sm)]"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GITHUB</span>
                  </a>
                  {/* <a
                    href={personalData.contact.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-[var(--shadow-offset-sm)]"
                  >
                    <TwitterIcon className="w-3.5 h-3.5" />
                    <span>X / TWITTER</span>
                  </a> */}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
