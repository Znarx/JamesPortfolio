"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, ExternalLink } from "lucide-react";
import Image from "next/image";

const roles = ["Web Developer", "UI/UX Designer", "Frontend Engineer", "Creative Builder"];
const floatingTags = ["React", "Next.js", "TypeScript", "Figma", "Node.js", "Creative"];

function TypeWriter({ words }: { words: string[] }) {
  const [current, setCurrent] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[current];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setText(text.slice(0, -1));
        if (text.length === 0) {
          setDeleting(false);
          setCurrent((c) => (c + 1) % words.length);
        }
      }
    }, deleting ? 50 : 90);
    return () => clearTimeout(timeout);
  }, [text, deleting, current, words]);

  return (
    <span style={{ color: "var(--red-primary)" }}>
      {text}
      <span className="type-cursor" />
    </span>
  );
}

export default function HeroSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 grid-bg"
    >
      {/* Ambient glows */}
      <div className="ambient-red w-[600px] h-[600px] top-1/4 -left-32 opacity-20" />
      <div className="ambient-red w-[400px] h-[400px] bottom-1/4 right-0 opacity-15" />

      <div className="max-w-7xl mx-auto w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Label */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <div className="w-8 h-px" style={{ background: "var(--red-primary)" }} />
              <span className="section-label">Portfolio 2025</span>
            </motion.div>

            {/* Hello */}
            <motion.p variants={itemVariants} className="hero-hello">
              Hello, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <h1 className="hero-name text-white">
                JAMES
                <br />
                <span style={{ color: "var(--red-primary)" }} className="text-glow-red">
                  CABRERA
                </span>
              </h1>
            </motion.div>

            {/* Typewriter */}
            <motion.div
              variants={itemVariants}
              style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(1rem, 2vw, 1.3rem)" }}
              className="text-gray-400"
            >
              <TypeWriter words={roles} />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-gray-400 leading-relaxed max-w-md"
              style={{ fontSize: "0.95rem" }}
            >
              I create modern, interactive, and user-focused web experiences that blend beautiful design with clean, efficient code.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 flex-wrap">
              <button
                className="btn-primary flex items-center gap-2"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                <ExternalLink size={14} />
                View Projects
              </button>
              <a
                href="/curriculum.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2"
                style={{ textDecoration: "none", cursor: "none" }}
              >
                <Download size={14} />
                Download CV
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex items-center gap-8 pt-4">
              {[["10+", "Projects"], ["5+", "Technologies"], ["2+", "Years Learning"]].map(([num, label]) => (
                <div key={label} className="flex flex-col">
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--red-primary)" }}>
                    {num}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--text-gray)" }}>
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Avatar card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Floating tags */}
            {floatingTags.map((tag, i) => (
              <motion.div
                key={tag}
                className="tag-pill absolute"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4 + i * 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
                style={{
                  top: `${15 + (i % 3) * 28}%`,
                  left: i < 3 ? "-10%" : "auto",
                  right: i >= 3 ? "-10%" : "auto",
                }}
              >
                {tag}
              </motion.div>
            ))}

            {/* Main avatar card */}
            <div className="relative w-80 h-[420px] glass clip-corner p-1 animate-pulse-red">
              <div className="w-full h-full clip-corner overflow-hidden relative">

                {/* ── PROFILE IMAGE ── */}
                <div
                  className="w-full h-full flex flex-col items-center"
                  style={{
                    background: "linear-gradient(135deg, #0d0d0d 0%, #1a0a0a 100%)",
                  }}
                >
                  {/* Photo fills top portion of card — explicit height so Next.js fill works */}
                  <div className="relative w-full h-80 overflow-hidden">
                    <Image
                      src="/profile.jpg"
                      alt="James Cabrera"
                      fill
                      className="object-cover object-top"
                      priority
                    />
                    {/* Gradient fade at bottom of photo into card bg */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to bottom, transparent 55%, #1a0a0a 100%)",
                      }}
                    />
                    {/* Subtle red scan-line overlay on photo */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,45,45,0.03) 2px, rgba(255,45,45,0.03) 4px)",
                      }}
                    />
                  </div>

                  {/* Name + role + badge sit below photo */}
                  <div className="flex flex-col items-center gap-2 pb-4 px-4">
                    <div className="text-center">
                      <p
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.1rem",
                          letterSpacing: "0.1em",
                          color: "white",
                        }}
                      >
                        JAMES CABRERA
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.6rem",
                          color: "var(--red-primary)",
                          letterSpacing: "0.3em",
                        }}
                      >
                        WEB DEVELOPER
                      </p>
                    </div>

                    {/* Available badge */}
                    <div
                      className="flex items-center gap-2 px-3 py-1.5"
                      style={{
                        background: "rgba(255,45,45,0.1)",
                        border: "1px solid rgba(255,45,45,0.3)",
                        clipPath:
                          "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)",
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          background: "#22c55e",
                          boxShadow: "0 0 6px #22c55e",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.6rem",
                          color: "#22c55e",
                          letterSpacing: "0.2em",
                        }}
                      >
                        AVAILABLE FOR WORK
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner decoration */}
              <div
                className="absolute top-0 right-0 w-6 h-6"
                style={{
                  background: "var(--red-primary)",
                  clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                }}
              />
            </div>

            {/* Orbiting ring */}
            <div
              className="absolute w-96 h-96 rounded-full border animate-spin-slow"
              style={{ borderColor: "rgba(255,45,45,0.1)", borderStyle: "dashed" }}
            />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          ref={scrollRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ cursor: "none" }}
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.4em",
              color: "var(--text-gray)",
            }}
          >
            SCROLL
          </span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={16} style={{ color: "var(--red-primary)" }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}