"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { RotatingText } from "@/components/ui/RotatingText";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };

  const item = reduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      };

  const avatar = reduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, scale: 0.92 },
        show: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      };

  return (
    <section className="relative overflow-hidden">
      {/* ── Layer 1: Engineering dot-grid ─────────────────────────────────────
           Fine radial dot pattern at very low opacity, masked with a radial
           ellipse so it fades toward the edges and never competes with text.
           `bg-[size:28px_28px]` matches the global .dot-grid spacing.        ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10
                   bg-[radial-gradient(#22d3ee_1px,transparent_1px)]
                   bg-[size:28px_28px]
                   opacity-[0.07]
                   [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,#000_60%,transparent_100%)]"
      />

      {/* ── Layer 2: Breathing aurora orbs ────────────────────────────────────
           Two softly blurred colour orbs that pulse slowly behind the headline.
           Gated behind motion-safe so reduced-motion users see a static glow.  ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-[15%] -z-10
                   h-[380px] w-[380px] rounded-full
                   bg-cyan-500/10 blur-3xl
                   motion-safe:animate-[aurora-breathe_8s_ease-in-out_infinite]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[30%] top-[25%] -z-10
                   h-[300px] w-[300px] rounded-full
                   bg-teal-500/10 blur-3xl
                   motion-safe:animate-[aurora-breathe_8s_ease-in-out_infinite_2.5s]"
      />

      {/* ── Existing ambient glows (cyan top-left, indigo mid-right) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full
                   bg-[radial-gradient(circle,rgba(6,182,212,0.18)_0%,transparent_65%)]
                   motion-safe:animate-glow-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[400px] w-[400px] rounded-full
                   bg-[radial-gradient(circle,rgba(99,102,241,0.13)_0%,transparent_65%)]
                   motion-safe:animate-drift-b"
      />

      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]"
        >
          <div className="max-w-3xl">
            {/* ── Status badge ── */}
            <motion.div variants={item} className="mb-5 inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-widest text-accent/90 uppercase">
                System Online // AI Automation &amp; Full-Stack
              </span>
            </motion.div>

            {/* Location */}
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground"
            >
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {profile.location}
            </motion.p>

            {/* Name — shimmer gradient on dark, solid on light */}
            <motion.h1
              variants={item}
              className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="hidden dark:inline shimmer">{profile.name}</span>
              <span className="inline dark:hidden text-foreground">{profile.name}</span>
            </motion.h1>

            {/* Rotating role */}
            <motion.p variants={item} className="mt-4 text-xl font-bold sm:text-2xl">
              <RotatingText
                items={profile.roles}
                itemClassName="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent
                               dark:from-cyan-300 dark:via-teal-300 dark:to-emerald-300"
              />
            </motion.p>

            {/* Headline */}
            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            >
              {profile.headline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              {/* Primary CTA — shimmer border glow */}
              <Button
                href="#projects"
                variant="primary"
                className="relative overflow-hidden shadow-[0_0_20px_hsl(var(--accent)/0.35)] transition-shadow hover:shadow-[0_0_28px_hsl(var(--accent)/0.55)]"
              >
                View Projects
              </Button>
              <Button
                href={profile.cvPath}
                variant="secondary"
                download
                className="border-border/60 bg-muted/40 text-foreground hover:border-accent/50 hover:bg-muted/60 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </Button>
              <Button
                href={profile.github}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                className="border-border/60 bg-muted/40 text-foreground hover:border-accent/50 hover:bg-muted/60 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </Button>
              <Button
                href={profile.linkedin}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                className="border-border/60 bg-muted/40 text-foreground hover:border-accent/50 hover:bg-muted/60 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </Button>
            </motion.div>
          </div>

          {/* ── Glowing avatar frame ── */}
          <motion.div
            variants={avatar}
            className="group relative mx-auto w-full max-w-[18rem] lg:mx-0 lg:ml-auto"
          >
            {/* Multi-layer glow ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full
                         bg-[radial-gradient(circle,rgba(6,182,212,0.28)_0%,rgba(99,102,241,0.18)_50%,transparent_75%)]
                         opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100
                         motion-safe:animate-glow-pulse"
            />
            {/* Outer crisp ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-full border border-accent/20
                         transition-all duration-500 group-hover:border-accent/50 group-hover:shadow-[0_0_24px_hsl(var(--accent)/0.25)]"
            />
            <div className="relative aspect-square overflow-hidden rounded-full border border-border/50 bg-card shadow-2xl">
              <Image
                src="/images/profile.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 640px) 18rem, 70vw"
                className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <a
          href="#about"
          aria-label="Scroll to About"
          className="mt-16 inline-flex items-center gap-2 rounded-md font-mono text-xs tracking-widest
                     text-muted-foreground transition-colors hover:text-accent
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                     focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
          SCROLL DOWN
        </a>
      </div>
    </section>
  );
}
