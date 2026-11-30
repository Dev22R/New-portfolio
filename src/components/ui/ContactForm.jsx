import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import Button from "./Button";
import Card from "./Card";
import { personalData, siteConfig } from "../../data/portfolio";
import {
  resetContactState,
  setContactSuccess,
  setContactValidationError,
  submitContactMessage
} from "../../store/slices/contactSlice";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "" // Honeypot field (must remain empty for real users)
};

/**
 * Contact form with client-side validation, honeypot spam protection,
 * Redux-powered backend API submission (POST /api/v1/contact), and mailto fallback.
 */
export default function ContactForm() {
  const dispatch = useDispatch();
  const { status, feedback } = useSelector((state) => state.contact);
  const [formData, setFormData] = useState(INITIAL_FORM);

  useEffect(() => {
    return () => {
      dispatch(resetContactState());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      dispatch(resetContactState());
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length > 80) {
      dispatch(setContactValidationError("Please enter your name (1-80 characters)."));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail) || trimmedEmail.length > 254) {
      dispatch(setContactValidationError("Please enter a valid email address."));
      return;
    }

    if (trimmedSubject.length > 120) {
      dispatch(setContactValidationError("Subject must be 120 characters or fewer."));
      return;
    }

    if (!trimmedMessage || trimmedMessage.length > 2000) {
      dispatch(setContactValidationError("Please enter a message (1-2000 characters)."));
      return;
    }

    if (siteConfig.apiUrl) {
      try {
        await dispatch(
          submitContactMessage({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
            website: formData.website
          })
        ).unwrap();
        setFormData(INITIAL_FORM);
      } catch {
        // Error state and feedback are handled by contactSlice
      }
      return;
    }

    // Fallback to mailto when VITE_API_URL is not configured yet
    const mailtoUrl = `mailto:${personalData.contact.email}?subject=${encodeURIComponent(
      trimmedSubject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(
      `Hi Devendra,\n\nName: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    )}`;

    window.location.href = mailtoUrl;
    dispatch(
      setContactSuccess(
        `Opening your email client. You can also write directly to ${personalData.contact.email}.`
      )
    );
  };

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Send a Message
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Share details about a role, internship, or project.
          </p>
        </div>

        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              Name <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              Email <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Full Stack Role / Project Inquiry"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
          >
            Message <span className="text-[var(--accent)]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about the opportunity or project..."
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] resize-y"
          />
        </div>

        <div aria-live="polite">
          {status === "error" && (
            <div className="p-3.5 rounded-[var(--radius-md)] border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}

          {status === "success" && (
            <div className="p-3.5 rounded-[var(--radius-md)] border border-[var(--status-border)] bg-[var(--status-bg)] text-[var(--status-fg)] text-sm flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          icon={status === "submitting" ? Loader2 : Send}
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </Card>
  );
}
