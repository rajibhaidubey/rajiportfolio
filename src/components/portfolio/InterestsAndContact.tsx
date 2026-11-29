import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Music,
  Guitar,
  Radio,
  Compass,
  Trophy,
  BookOpen,
  ShieldCheck,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  ArrowUp,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { NAV_LINKS, PERSONAL_INTERESTS, PROFILE } from "@/data/portfolio";

export const EMAILJS_CONFIG = {
  endpoint: "https://api.emailjs.com/api/v1.0/email/send",
  serviceId: "service_2cpad5r",
  templateId: "template_rn8tuhs",
  publicKey: "ty0y_hs2zkCW0OypG",
} as const;

const INTEREST_ICONS = {
  singing: Music,
  instruments: Guitar,
  jamming: Radio,
  travelling: Compass,
  badminton: Trophy,
  reading: BookOpen,
  cyber: ShieldCheck,
} as const;

export function InterestsAndContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const nextErrors: Record<string, string> = {};
    if (!trimmedName || trimmedName.length < 2) {
      nextErrors["name"] = "Please enter your name (at least 2 characters).";
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors["email"] = "Please enter a valid email address.";
    }
    if (!trimmedSubject || trimmedSubject.length < 3) {
      nextErrors["subject"] = "Please add a short subject.";
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      nextErrors["message"] = "Please write a message of at least 10 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please fix the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setSubmitted(false);
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(EMAILJS_CONFIG.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.serviceId,
          template_id: EMAILJS_CONFIG.templateId,
          user_id: EMAILJS_CONFIG.publicKey,
          template_params: {
            name: trimmedName,
            from_name: trimmedName,
            email: trimmedEmail,
            from_email: trimmedEmail,
            reply_to: trimmedEmail,
            subject: trimmedSubject,
            title: trimmedSubject,
            message: trimmedMessage,
            to_name: PROFILE.displayName,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(errorText || `Email service returned status ${response.status}`);
      }

      setSubmitted(true);
      toast.success("Message sent! Rajibhai will receive it in his Gmail inbox.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      const detail = error instanceof Error ? error.message : "Unable to send message.";
      setSubmitError(detail);
      toast.error("Could not send your message right now. Please try again or email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="interests" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
                Beyond Coding
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Personal Interests &amp; Creative Energy
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Music, exploration, sports, and curiosity that keep my perspective fresh off-screen.
              </p>
            </div>

            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-foreground"
            >
              <Instagram className="h-4 w-4 text-cyan-glow" />
              Explore on Instagram
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PERSONAL_INTERESTS.map((interest, index) => {
              const Icon = INTEREST_ICONS[interest.id];
              return (
                <motion.div
                  key={interest.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`glass-card rounded-3xl p-5 ${
                    index === PERSONAL_INTERESTS.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <span className="icon-plinth inline-flex h-10 w-10 items-center justify-center rounded-xl text-cyan-glow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-foreground">
                    {interest.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {interest.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="cta-gradient-band mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[2rem] p-8 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary-foreground/85 uppercase">
              Open to Internships, Projects &amp; Hackathons
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Got a Project or Opportunity? Let&apos;s Talk
            </h2>
            <p className="mt-2 text-sm text-primary-foreground/85 sm:text-base">
              Always excited to collaborate on Android apps, software ideas, and tech events.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-accent px-7 py-3.5 text-sm font-bold text-background transition-transform hover:-translate-y-0.5"
          >
            Start a Conversation
            <Send className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s Connect
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Reach out directly by email, phone, or social profiles — or send a message below.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-card flex items-center gap-4 rounded-2xl p-5"
              >
                <span className="icon-plinth flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-cyan-glow">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="truncate font-display text-sm font-semibold text-foreground">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="glass-card flex items-center gap-4 rounded-2xl p-5"
              >
                <span className="icon-plinth flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-cyan-glow">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="font-display text-sm font-semibold text-foreground">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
                <span className="icon-plinth flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-cyan-glow">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-display text-sm font-semibold text-foreground">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex flex-col items-center justify-center gap-1.5 rounded-2xl p-4 text-xs font-medium text-foreground"
                >
                  <Linkedin className="h-5 w-5 text-cyan-glow" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex flex-col items-center justify-center gap-1.5 rounded-2xl p-4 text-xs font-medium text-foreground"
                >
                  <Github className="h-5 w-5 text-cyan-glow" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex flex-col items-center justify-center gap-1.5 rounded-2xl p-4 text-xs font-medium text-foreground"
                >
                  <Instagram className="h-5 w-5 text-cyan-glow" />
                  Instagram
                </a>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-foreground">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Recruiter or collaborator name"
                      className="mt-1.5 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-glow focus:outline-none disabled:opacity-60"
                    />
                    {errors["name"] && (
                      <p className="mt-1 text-xs text-destructive">{errors["name"]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-foreground">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-glow focus:outline-none disabled:opacity-60"
                    />
                    {errors["email"] && (
                      <p className="mt-1 text-xs text-destructive">{errors["email"]}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-foreground">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Internship, Android project, or hackathon invite"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-glow focus:outline-none disabled:opacity-60"
                  />
                  {errors["subject"] && (
                    <p className="mt-1 text-xs text-destructive">{errors["subject"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                    placeholder="Share a bit about your idea or opportunity..."
                    className="mt-1.5 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-glow focus:outline-none disabled:opacity-60"
                  />
                  {errors["message"] && (
                    <p className="mt-1 text-xs text-destructive">{errors["message"]}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-electric inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      Sending...
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-xs text-foreground"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                    <span>
                      Delivery failed ({submitError}). Please try again or email directly at{" "}
                      <a href={`mailto:${PROFILE.email}`} className="underline">
                        {PROFILE.email}
                      </a>
                      .
                    </span>
                  </div>
                )}

                {submitted && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-cyan-glow/35 bg-cyan-glow/10 p-4 text-xs text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" />
                    <span>
                      Message sent! Thanks for reaching out — your note has been delivered to{" "}
                      <a href={`mailto:${PROFILE.email}`} className="underline">
                        {PROFILE.email}
                      </a>
                      .
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
          <div>
            <p className="font-display text-lg font-bold text-foreground">
              {PROFILE.displayName}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              © {new Date().getFullYear()} {PROFILE.displayName}. All rights reserved.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:text-cyan-glow"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:text-cyan-glow"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:text-cyan-glow"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="btn-electric ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}