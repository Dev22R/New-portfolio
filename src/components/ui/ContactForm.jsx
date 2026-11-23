import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import Button from "../common/Button";
import { personalData } from "../../data/personal";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      setStatus("error");
      setErrorMessage("Message must be at least 10 characters long.");
      return;
    }

    setStatus("submitting");

    setTimeout(() => {
      const mailtoUrl = `mailto:${personalData.contact.email}?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${formData.subject || "Collaboration"}`
      )}&body=${encodeURIComponent(
        `Hi Devendra,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
      )}`;

      window.location.href = mailtoUrl;
      setStatus("success");
    }, 500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] p-6 sm:p-8 shadow-[var(--shadow-offset)] space-y-5"
    >
      <div className="border-b border-[var(--border-secondary)] pb-3 mb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)] font-bold block mb-1">
          [ INTAKE // COMMUNICATION ]
        </span>
        <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
          Send a Direct Message
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-semibold mb-1.5"
          >
            Your Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            className="w-full px-3.5 py-2.5 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] rounded-none font-sans"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-semibold mb-1.5"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. john@company.com"
            className="w-full px-3.5 py-2.5 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] rounded-none font-sans"
          />
        </div>
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-semibold mb-1.5"
        >
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g. Full-Time Opportunity / Project Inquiry"
          className="w-full px-3.5 py-2.5 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] rounded-none font-sans"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-semibold mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Detail your engineering requirements, project scope, or opportunity..."
          className="w-full px-3.5 py-2.5 bg-[var(--bg-card-subtle)] border border-[var(--border-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] rounded-none font-sans resize-none"
        />
      </div>

      {/* Error state */}
      {status === "error" && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Success state */}
      {status === "success" && (
        <div className="p-3 bg-[var(--highlight-lime)]/20 border border-[var(--border-primary)] text-[var(--text-primary)] text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--text-primary)]" />
          <span>
            Email client opened! You can also email directly at <strong>{personalData.contact.email}</strong>.
          </span>
        </div>
      )}

      {/* Submit button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="cobalt"
          size="md"
          icon={status === "submitting" ? Loader2 : Send}
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "PREPARING DISPATCH..." : "DISPATCH MESSAGE [→]"}
        </Button>
      </div>
    </form>
  );
}
