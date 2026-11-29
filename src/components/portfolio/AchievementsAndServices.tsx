import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  Linkedin,
  Smartphone,
  Coffee,
  Cpu,
  Layers,
  Lightbulb,
  Terminal,
  Shield,
} from "lucide-react";
import {
  ACHIEVEMENT_PLACEHOLDERS,
  PROFILE,
  SERVICES,
} from "@/data/portfolio";

const SERVICE_ICONS = {
  android: Smartphone,
  java: Coffee,
  "c-prog": Cpu,
  mobile: Layers,
  "problem-solving": Lightbulb,
  software: Terminal,
  "ethical-hacking": Shield,
} as const;

export function AchievementsAndServices() {
  return (
    <>
      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="achievements" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
                Achievements &amp; Certifications
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Milestones, Workshops &amp; Credentials
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Verified hackathons, certifications, and workshops are tracked on LinkedIn. Below
                are editable slots ready for your exact titles and dates.
              </p>
            </div>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-electric inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
            >
              <Linkedin className="h-4 w-4" />
              View LinkedIn Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ACHIEVEMENT_PLACEHOLDERS.map((item, index) => (
              <motion.div
                key={item.type}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card flex flex-col rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="icon-plinth inline-flex h-10 w-10 items-center justify-center rounded-xl text-cyan-glow">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-gold-accent/35 bg-gold-accent/10 px-2.5 py-1 font-mono text-[10px] font-medium text-gold-accent">
                    {item.date}
                  </span>
                </div>

                <p className="mt-4 font-mono text-xs text-cyan-glow">{item.type}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-electric">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="services" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
              Services &amp; Expertise
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How I Can Contribute &amp; Build
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Seven focused areas spanning mobile application development, core programming, and
              ongoing cybersecurity exploration.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.id];
              const isFeatured = index === 0;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`rounded-3xl p-6 ${
                    isFeatured ? "glass-card-featured" : "glass-card"
                  } ${index === SERVICES.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
                >
                  <span className="icon-plinth inline-flex h-11 w-11 items-center justify-center rounded-2xl text-cyan-glow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}