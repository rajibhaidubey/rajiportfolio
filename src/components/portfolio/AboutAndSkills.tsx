import { motion } from "framer-motion";
import {
  Code2,
  Wrench,
  Users,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  ABOUT_PARAGRAPHS,
  JOURNEY_TIMELINE,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

const GROUP_ICONS = {
  languages: Code2,
  tools: Wrench,
  professional: Users,
} as const;

export function AboutAndSkills() {
  return (
    <>
      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="about" className="relative overflow-x-clip py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="relative mx-auto flex justify-center lg:col-span-5"
            >
              <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-dashed border-electric/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-gradient-to-tr from-electric/35 via-violet/25 to-cyan-glow/30 blur-xl"
                />
                <div className="relative h-60 w-60 overflow-hidden rounded-full p-[2.5px] sm:h-68 sm:w-68">
                  <div aria-hidden="true" className="holo-ring absolute -inset-6 opacity-80" />
                  <div className="glass-panel relative h-full w-full overflow-hidden rounded-full p-2">
                    <img
                      src={PROFILE.portraitUrl}
                      alt="Rajibhai Dubey"
                      className="h-full w-full rounded-full object-cover object-[50%_16%]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
                About Me
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Building Practical Software, Not Just Code
              </h2>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {ABOUT_PARAGRAPHS.map((text) => (
                  <p key={text.slice(0, 24)}>{text}</p>
                ))}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="glass-card flex items-start gap-3 rounded-2xl p-4">
                  <span className="icon-plinth flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-cyan-glow">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-foreground">
                      {PROFILE.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      GCOEN Nagpur · {PROFILE.academicYear}
                    </p>
                  </div>
                </div>

                <div className="glass-card flex items-start gap-3 rounded-2xl p-4">
                  <span className="icon-plinth flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-cyan-glow">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-foreground">
                      2 Months Industrial Training
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Mountreach Solution Pvt. Ltd.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href="#experience"
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  View My Training &amp; Journey
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          <div className="mt-16">
            <h3 className="text-center font-display text-xl font-bold text-foreground sm:text-2xl">
              Computer Science Journey
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {JOURNEY_TIMELINE.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card relative rounded-2xl p-6"
                >
                  <span className="font-mono text-xs font-semibold text-cyan-glow">
                    0{index + 1} · {step.period}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-electric">{step.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.summary}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="skills" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
              Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Core Stack &amp; Professional Strengths
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Practical languages, development tools, and collaborative skills applied across
              academic and Android projects.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group, index) => {
              const Icon = GROUP_ICONS[group.id];
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`rounded-3xl p-7 ${
                    group.featured ? "glass-card-featured" : "glass-card"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="icon-plinth inline-flex h-12 w-12 items-center justify-center rounded-2xl text-cyan-glow">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] tracking-widest text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{group.subtitle}</p>

                  <ul className="mt-6 space-y-3">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/45 px-4 py-3 text-sm font-medium text-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-glow" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}