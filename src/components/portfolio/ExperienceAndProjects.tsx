import { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  Clock,
  Smartphone,
  ArrowUpRight,
  Github,
  X,
  Info,
} from "lucide-react";
import {
  EXPERIENCE_ITEM,
  FEATURED_PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";

export function ExperienceAndProjects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <>
      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="experience" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
              Experience &amp; Industrial Training
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Hands-On Industry Exposure
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative mx-auto mt-12 max-w-4xl"
          >
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 hidden w-px bg-gradient-to-b from-cyan-glow via-electric to-violet sm:block"
            />

            <div className="glass-card-featured relative rounded-3xl p-6 sm:ml-12 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[2.15rem] hidden h-4 w-4 rounded-full border-2 border-cyan-glow bg-background shadow-[0_0_16px_var(--cyan-glow)] sm:block"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-electric/20 px-3 py-1 font-mono text-xs font-medium text-cyan-glow">
                    <Smartphone className="h-3.5 w-3.5" />
                    {EXPERIENCE_ITEM.domain}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                    {EXPERIENCE_ITEM.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground/90">
                    <Building2 className="h-4 w-4 text-cyan-glow" />
                    {EXPERIENCE_ITEM.organization}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs font-medium">
                  <span className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-foreground">
                    <Calendar className="h-3.5 w-3.5 text-cyan-glow" />
                    Start: {EXPERIENCE_ITEM.startDate}
                  </span>
                  <span className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-foreground">
                    <Clock className="h-3.5 w-3.5 text-cyan-glow" />
                    {EXPERIENCE_ITEM.duration}
                  </span>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {EXPERIENCE_ITEM.highlights.map((item) => (
                  <li
                    key={item.slice(0, 20)}
                    className="rounded-2xl border border-border/70 border-t-cyan-glow/40 bg-background/55 p-4 text-sm leading-relaxed text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <div aria-hidden="true" className="section-divider mx-auto max-w-5xl" />
      <section id="projects" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-glow uppercase">
              Featured Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Digital Project Showcases
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Selected healthcare and community initiatives built with practical focus.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {FEATURED_PROJECTS.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary/40">
                  <img
                    src={project.image}
                    alt={`${project.name} application preview`}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent"
                  />
                  {project.isPlaceholder && (
                    <span className="glass-panel absolute top-3 right-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium text-gold-accent">
                      Editable Placeholder
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-cyan-glow">{project.category}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.overview}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-border/80 bg-background/55 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn-electric inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} on GitHub`}
                      className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:text-cyan-glow"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="glass-panel absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:text-cyan-glow"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-2xl">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.name} preview`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <p className="mt-5 font-mono text-xs text-cyan-glow">{selectedProject.category}</p>
            <h3 id="project-modal-title" className="mt-1 font-display text-2xl font-bold text-foreground">
              {selectedProject.name}
            </h3>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wider text-foreground uppercase">
                  Project Overview
                </h4>
                <p className="mt-1">{selectedProject.overview}</p>
              </div>
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wider text-foreground uppercase">
                  Problem Being Solved
                </h4>
                <p className="mt-1">{selectedProject.problemSolved}</p>
              </div>
              {selectedProject.placeholderNote && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-gold-accent/35 bg-gold-accent/10 p-3.5 text-xs text-foreground/90">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-accent" />
                  <span>{selectedProject.placeholderNote}</span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <Github className="h-4 w-4" />
                {selectedProject.repoLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}