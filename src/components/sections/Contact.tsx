"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/providers/MotionProvider";
import { cn } from "@/lib/utils";

const TOPICS = [
  "Full-Stack Application",
  "AI / Generative Media System",
  "Backend & Cloud Architecture",
  "Engineering Collaboration",
];

export function Contact() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[1]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      showToast("Email copied to clipboard", SITE_CONFIG.contact.email);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      showToast("Copy unavailable", SITE_CONFIG.contact.email);
    }
  };

  const handleSocialPlaceholder = (platform: string) => {
    showToast(
      `${platform} URL is ready to configure`,
      "Update SITE_CONFIG.contact in src/data/site.ts with your live profile URL."
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and project message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
    showToast(
      "Message prepared",
      "Your inquiry is validated and ready — you can also launch your mail client directly."
    );
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `[${topic}] Inquiry from ${name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${name} (${email})`
  )}`;

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[440px] bg-[radial-gradient(ellipse_65%_55%_at_50%_100%,rgba(139,92,246,0.14),rgba(0,217,255,0.05)_55%,transparent_80%)]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="Have an Interesting Idea? Let's Build It."
          subtitle="Open to discussing full-stack applications, generative AI systems, cloud infrastructure, and engineering collaborations."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5 Cols: Channels & Resume */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Reach out directly or connect through engineering profiles.
                Placeholder contact links can be swapped in{" "}
                <code className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--accent-cyan)]">
                  src/data/site.ts
                </code>
                .
              </p>

              <div className="mt-6 space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">
                        Email{" "}
                        {SITE_CONFIG.contact.emailIsPlaceholder &&
                          "(placeholder)"}
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="block truncate font-mono text-xs text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                {SITE_CONFIG.contact.linkedinUrl ? (
                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[var(--accent-cyan)]/55"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]">
                      <FaLinkedinIn className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">LinkedIn</p>
                      <p className="truncate font-mono text-xs text-[var(--text-primary)]">
                        {SITE_CONFIG.contact.linkedinLabel}
                      </p>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSocialPlaceholder("LinkedIn")}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 text-left transition-colors hover:border-[var(--accent-cyan)]/55"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]">
                      <FaLinkedinIn className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">LinkedIn</p>
                      <p className="truncate font-mono text-xs text-[var(--text-secondary)]">
                        {SITE_CONFIG.contact.linkedinLabel}
                      </p>
                    </div>
                  </button>
                )}

                {/* GitHub */}
                {SITE_CONFIG.contact.githubUrl ? (
                  <a
                    href={SITE_CONFIG.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[var(--accent-violet)]/55"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]">
                      <FaGithub className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">GitHub</p>
                      <p className="truncate font-mono text-xs text-[var(--text-primary)]">
                        {SITE_CONFIG.contact.githubLabel}
                      </p>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSocialPlaceholder("GitHub")}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 text-left transition-colors hover:border-[var(--accent-violet)]/55"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]">
                      <FaGithub className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">GitHub</p>
                      <p className="truncate font-mono text-xs text-[var(--text-secondary)]">
                        {SITE_CONFIG.contact.githubLabel}
                      </p>
                    </div>
                  </button>
                )}
              </div>

              {/* Location + Resume Download */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
                <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <span>Based in {SITE_CONFIG.location}</span>
                </div>

                <Button
                  href={SITE_CONFIG.contact.resumePath}
                  download="Md-Mansoor-Alam-Resume.pdf"
                  variant="secondary"
                  size="sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </Button>
              </div>
            </div>

            {/* Animated CTA Highlight Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[var(--accent-violet)]/35 bg-gradient-to-br from-[var(--accent-violet-soft)] via-[var(--bg-secondary)] to-[var(--accent-cyan-soft)] p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-primary)]/80 text-[var(--accent-cyan)]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    Turning complex AI ideas into shipping products
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    From React and Next.js interfaces to FastAPI services,
                    Gemini / Vertex AI workflows, and Cloud Run GPU workers.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Cols: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Thanks, {name.trim()} — message ready to send.
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
                  This portfolio runs statically without storing form entries on
                  a third-party server. Click below to open your email app with
                  your message pre-filled, or edit your inquiry.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button href={mailtoHref} external variant="primary" size="md">
                    <Mail className="h-4 w-4" />
                    <span>Open in Email Client</span>
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setSubmitted(false)}
                  >
                    <span>Edit Message</span>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    Start a conversation
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Share what you&apos;re building or exploring — I&apos;d be glad to
                    discuss technical architecture or collaboration.
                  </p>
                </div>

                {/* Topic Selector */}
                <fieldset>
                  <legend className="text-xs font-medium text-[var(--text-secondary)]">
                    Topic
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                            active
                              ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                          )}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Verma"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-colors focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-colors focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Project or inquiry details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the system, AI workflow, or product you have in mind..."
                    className="mt-2 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-colors focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-500"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[var(--text-muted)]">
                    No spam or tracking — direct engineering conversation.
                  </p>
                  <Button type="submit" variant="primary" size="lg">
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
