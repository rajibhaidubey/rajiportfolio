import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Sparkles,
  GraduationCap,
  Smartphone,
  Linkedin,
  Github,
  Instagram,
  ChevronDown,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { HeroCanvas3D } from "./HeroCanvas3D";

function useTypingCycle(words: readonly string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex] ?? "";
    const doneTyping = !deleting && displayed === current;
    const doneDeleting = deleting && displayed.length === 0;

    const delay = doneTyping ? 1700 : doneDeleting ? 260 : deleting ? 42 : 78;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
      } else if (doneDeleting) {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (deleting) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setDisplayed(current.slice(0, displayed.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, wordIndex, words]);

  return displayed;
}

export function HeroSection() {
  const activeRole = useTypingCycle(PROFILE.typingRoles);

  return (
    <section
      id="home"
      className="bg-hero-backdrop relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 lg:col-span-7"
        >
          <div className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-glow">
            <Sparkles className="h-3.5 w-3.5" />
            <span>B.Tech CSE · GCOEN Nagpur</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            Hello, I&apos;m
            <span className="text-gradient-electric mt-1 block">{PROFILE.name}</span>
          </h1>

          <p className="mt-4 font-mono text-base font-medium text-cyan-glow sm:text-lg">
            &gt; {activeRole}
            <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-cyan-glow align-middle" />
          </p>

          <p className="mt-4 text-sm font-medium tracking-wide text-foreground/90 sm:text-base">
            {PROFILE.headline}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {PROFILE.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-electric inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="glass-card inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground"
            >
              <Mail className="h-4 w-4 text-cyan-glow" />
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              Connect
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:border-cyan-glow/50 hover:text-cyan-glow"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:border-cyan-glow/50 hover:text-cyan-glow"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:border-cyan-glow/50 hover:text-cyan-glow"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5 lg:max-w-none"
        >
          <div className="relative flex aspect-square w-full max-w-[420px] items-center justify-center">
            <HeroCanvas3D />

            <div
              aria-hidden="true"
              className="animate-pulse-orbit absolute h-64 w-64 rounded-full bg-electric/20 blur-3xl sm:h-72 sm:w-72"
            />

            <div className="relative z-10 h-60 w-60 overflow-hidden rounded-[2.1rem] p-[2.5px] sm:h-72 sm:w-72">
              <div aria-hidden="true" className="holo-ring absolute -inset-6 opacity-85" />
              <div className="glass-panel relative h-full w-full overflow-hidden rounded-[1.95rem] p-2">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Rajibhai Dubey portrait"
                  className="h-full w-full rounded-[1.5rem] object-cover object-[50%_16%]"
                />
              </div>
            </div>

            <div className="glass-panel animate-float-slow absolute top-5 right-0 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:right-2">
              <span className="icon-plinth flex h-8 w-8 items-center justify-center rounded-xl text-cyan-glow">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-foreground">GCOEN Nagpur</p>
                <p className="text-[11px] text-muted-foreground">B.Tech CSE · 2nd Year</p>
              </div>
            </div>

            <div className="glass-panel animate-float-slow absolute bottom-5 left-0 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:left-2">
              <span className="icon-plinth flex h-8 w-8 items-center justify-center rounded-xl text-cyan-glow">
                <Smartphone className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-foreground">Android Dev</p>
                <p className="text-[11px] text-muted-foreground">Mountreach Trained</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About Me"
          className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-cyan-glow"
        >
          <span>Scroll</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}