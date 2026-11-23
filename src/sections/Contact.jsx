import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Clock
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/common/SocialIcons";
import SectionHeading from "../components/common/SectionHeading";
import ContactForm from "../components/ui/ContactForm";
import { personalData } from "../data/personal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-sky-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Get In Touch"
          title="Have an Idea? Let's Build Something Together."
          subtitle="Open for full-time engineering roles, technical consultations, and high-impact full stack web applications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold block mb-2">
                  Direct Communication
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Let's talk about your next project.
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Whether you have an open Full Stack role, require an MVP engineered from scratch, or need an existing MERN system scaled, I'd love to connect.
                </p>
              </div>

              {/* Email direct copy card */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-mono text-slate-500 block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${personalData.contact.email}`}
                      className="text-xs sm:text-sm font-mono text-white hover:text-sky-400 transition-colors truncate block"
                    >
                      {personalData.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location & Timezone */}
              <div className="space-y-3 pt-2 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Location: {personalData.contact.locationText}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Timezone: {personalData.contact.workingHours}</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-slate-800">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block mb-3">
                  Professional Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={personalData.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-500/40 text-xs font-mono transition-all"
                  >
                    <LinkedinIcon className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personalData.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-500/40 text-xs font-mono transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalData.contact.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-500/40 text-xs font-mono transition-all"
                  >
                    <TwitterIcon className="w-4 h-4" />
                    <span>X / Twitter</span>
                  </a>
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
    </section>
  );
}
