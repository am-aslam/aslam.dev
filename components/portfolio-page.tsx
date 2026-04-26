"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Radio,
  Sparkles
} from "lucide-react";
import { AmbientScene } from "@/components/ambient-scene";
import { ContactForm } from "@/components/contact-form";
import { CursorGlow } from "@/components/cursor-glow";
import { experience, owner, projects, skills } from "@/data/portfolio";

const navItems = [
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" }
];

const cinematicEase = [0.22, 1, 0.36, 1] as const;

const reveal: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(14px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: cinematicEase }
  }
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

function scrollToId(target: string) {
  document.getElementById(target)?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

export function PortfolioPage() {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 26, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 26, mass: 0.5 });
  const portraitX = useTransform(
    smoothX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-18, 18]
  );
  const portraitY = useTransform(
    smoothY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  );
  const ringX = useTransform(
    smoothX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [16, -16]
  );
  const ringY = useTransform(
    smoothY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [12, -12]
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-black text-white"
      onPointerMove={handlePointerMove}
    >
      <AmbientScene />
      <CursorGlow />
      <div className="ambient-grid" aria-hidden="true" />
      <div className="page-vignette" aria-hidden="true" />

      <Header />

      <section
        id="home"
        className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:min-h-screen"
      >
        <HeroMicroElements />

        <motion.div
          aria-hidden="true"
          className="hero-ring"
          style={{ x: ringX, y: ringY }}
          initial={{ opacity: 0, scale: 0.82, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.25, ease: cinematicEase }}
        />

        <motion.h1
          className="hero-title hero-title-backdrop font-display"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          {"ASLAM".split("").map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              className="inline-block"
              variants={{
                hidden: { opacity: 0, y: 80, rotateX: 45 },
                show: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  transition: { duration: 0.9, ease: cinematicEase }
                }
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          aria-hidden="true"
          className="portrait-shell"
          style={{ x: portraitX, y: portraitY }}
          initial={{ opacity: 0, scale: 1.08, filter: "blur(18px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.35, delay: 0.1, ease: cinematicEase }}
        >
          <Image
            src="/images/muhammed-aslam-hero-pro.jpeg"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 72vw, 520px"
            className="object-cover object-center contrast-110"
          />
          <div className="portrait-mask" />
        </motion.div>

        <motion.div
          className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center text-center"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.div
            className="mb-8 flex items-center gap-3 text-[0.66rem] uppercase tracking-[0.48em] text-white/55"
            variants={reveal}
          >
            <span className="h-px w-10 bg-white/30" />
            <span>Muhammed Aslam</span>
            <span className="hidden h-px w-10 bg-white/30 sm:block" />
          </motion.div>

          <div aria-hidden="true" className="hero-title-spacer" />

          <motion.div
            className="mt-2 flex w-full max-w-3xl flex-col items-center justify-between gap-2 text-[0.68rem] uppercase tracking-[0.42em] text-white/60 sm:flex-row"
            variants={reveal}
          >
            <span>AI ENGINEER</span>
            <span className="hidden h-px flex-1 bg-white/15 sm:block" />
            <span>IND / LLM SYSTEMS</span>
          </motion.div>

          <motion.p
            className="mt-8 max-w-2xl text-balance text-base leading-8 text-white/72 sm:text-lg"
            variants={reveal}
          >
            Building Agentic AI Systems & Future Tech
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
            variants={reveal}
          >
            <button
              className="premium-button group"
              type="button"
              onClick={() => scrollToId("projects")}
            >
              View Projects
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <button
              className="ghost-button group"
              type="button"
              onClick={() => scrollToId("contact")}
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      <section id="about" className="section-shell">
        <RevealBlock>
          <div className="section-kicker">01 / About</div>
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <h2 className="section-title font-display">Production AI, engineered with taste.</h2>
            <p className="section-copy">
              AI/ML Engineer focused on Generative AI, RAG pipelines, agentic
              workflows, and scalable production-grade AI systems.
            </p>
          </div>
        </RevealBlock>
      </section>

      <section id="experience" className="section-shell">
        <RevealBlock>
          <div className="section-kicker">02 / Experience</div>
          <div className="timeline">
            {experience.map((item, index) => (
              <motion.article
                className="timeline-item"
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
              >
                <span className="timeline-dot" />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                    <p className="mt-1 text-sm uppercase tracking-[0.3em] text-white/45">
                      {item.company}
                    </p>
                  </div>
                  <span className="text-sm text-white/58">{item.period}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </RevealBlock>
      </section>

      <section className="section-shell">
        <RevealBlock>
          <div className="section-kicker">03 / Skills</div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-tile"
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.025 }}
              >
                <span>{skill}</span>
              </motion.div>
            ))}
          </div>
        </RevealBlock>
      </section>

      <section id="projects" className="section-shell">
        <RevealBlock>
          <div className="section-kicker">04 / Projects</div>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <motion.article
                className="project-card group"
                key={project.title}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -8, rotateX: 1.4, rotateY: -1.4 }
                }
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm text-white/42">
                    {project.index}
                  </span>
                  <Sparkles className="h-4 w-4 text-white/45 transition-transform duration-500 group-hover:rotate-45 group-hover:text-white" />
                </div>
                <h3 className="mt-10 text-2xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-4 leading-7 text-white/58">{project.summary}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span className="micro-pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </RevealBlock>
      </section>

      <section id="contact" className="section-shell pb-28">
        <RevealBlock>
          <div className="section-kicker">05 / Contact</div>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <h2 className="section-title font-display">Ready for the next intelligent system.</h2>
              <div className="mt-8 space-y-4 text-white/62">
                <a className="contact-link" href={`mailto:${owner.email}`}>
                  <Mail className="h-4 w-4" />
                  {owner.email}
                </a>
                <p className="contact-link">
                  <MapPin className="h-4 w-4" />
                  {owner.location}
                </p>
                <div className="flex gap-3 pt-3">
                  <a
                    className="icon-button"
                    href={owner.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    className="icon-button"
                    href={owner.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </RevealBlock>
      </section>
    </main>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 shadow-soft-white backdrop-blur-xl sm:px-5">
        <button
          className="font-display text-sm tracking-[0.32em] text-white"
          type="button"
          onClick={() => scrollToId("home")}
        >
          AS.
        </button>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/55 transition hover:text-white"
              key={item.target}
              type="button"
              onClick={() => scrollToId(item.target)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <a
          className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white/68 transition hover:border-white/30 hover:text-white"
          href={`mailto:${owner.email}`}
        >
          <Radio className="h-3.5 w-3.5" />
          Online
        </a>
      </nav>
    </header>
  );
}

function HeroMicroElements() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <motion.div
        className="micro-copy left-5 top-28 sm:left-10"
        animate={{ y: [0, -8, 0], opacity: [0.42, 0.78, 0.42] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        IND / 10.8505N
        <br />
        SYS-AGENTIC-01
      </motion.div>
      <motion.div
        className="micro-copy right-5 top-32 text-right sm:right-10"
        animate={{ y: [0, 10, 0], opacity: [0.38, 0.72, 0.38] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        LLM CORE
        <br />
        2026 / RAG
      </motion.div>
      <div className="absolute left-6 top-1/2 hidden h-28 w-px bg-gradient-to-b from-transparent via-white/28 to-transparent md:block" />
      <div className="absolute right-6 top-1/2 hidden h-28 w-px bg-gradient-to-b from-transparent via-white/28 to-transparent md:block" />
      <div className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[0.62rem] uppercase tracking-[0.5em] text-white/36 sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-white/55" />
        Neural Interface
        <span className="h-1.5 w-1.5 rounded-full bg-white/55" />
      </div>
    </div>
  );
}

function RevealBlock({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={reveal}
    >
      {children}
    </motion.div>
  );
}
