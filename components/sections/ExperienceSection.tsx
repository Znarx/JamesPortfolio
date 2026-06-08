"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    period: "2022",
    title: "Started Web Development",
    company: "Self-Taught",
    description: "Began learning HTML, CSS, and JavaScript. Built first static websites and discovered a passion for frontend development.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    period: "2022–2023",
    title: "Frontend Development",
    company: "Personal Projects",
    description: "Dove deep into React, learned component architecture, state management, and modern frontend workflows.",
    tags: ["React", "Tailwind CSS", "Git"],
  },
  {
    period: "2023",
    title: "Backend Development",
    company: "Learning Phase",
    description: "Explored server-side programming with Node.js and Express. Built REST APIs and connected to databases.",
    tags: ["Node.js", "Express", "MySQL"],
  },
  {
    period: "2023–2024",
    title: "Full Stack Projects",
    company: "Portfolio Work",
    description: "Combined frontend and backend skills to deliver complete web applications with authentication, databases, and deployments.",
    tags: ["Next.js", "TypeScript", "MongoDB"],
  },
  {
    period: "2024–2025",
    title: "UI/UX & Creative Dev",
    company: "Ongoing",
    description: "Exploring design systems, animation libraries (GSAP, Framer Motion), Three.js, and creating visually rich web experiences.",
    tags: ["Figma", "GSAP", "Three.js"],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative py-32 px-6 grid-bg">
      <div className="ambient-red w-96 h-96 top-1/3 left-0 opacity-10" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="section-label">04 — Experience</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, var(--red-primary), transparent)" }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="section-title text-white mb-20"
        >
          MY
          <br />
          <span style={{ color: "var(--red-primary)" }}>JOURNEY</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(to bottom, transparent, var(--red-primary) 10%, var(--red-secondary) 90%, transparent)",
              transform: "translateX(-50%)",
            }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 + 0.2 }}
                  className={`relative flex items-start gap-8 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-2 -translate-x-1/2 z-10"
                    style={{
                      background: "var(--dark-bg)",
                      borderColor: "var(--red-primary)",
                      boxShadow: "0 0 15px rgba(255,45,45,0.5)",
                      top: "12px",
                    }}
                  />

                  {/* Card */}
                  <div
                    className={`ml-16 md:ml-0 glass clip-corner p-6 w-full md:w-[45%] ${
                      isLeft ? "md:mr-auto md:ml-0" : "md:ml-auto md:mr-0"
                    }`}
                  >
                    {/* Period */}
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.65rem",
                          color: "var(--red-primary)",
                          letterSpacing: "0.2em",
                        }}
                      >
                        {exp.period}
                      </span>
                      <div className="h-px flex-1" style={{ background: "var(--dark-border)" }} />
                    </div>

                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", letterSpacing: "0.05em", marginBottom: "4px" }}>
                      {exp.title}
                    </h3>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-gray)", letterSpacing: "0.15em", marginBottom: "12px" }}>
                      {exp.company.toUpperCase()}
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tag-pill">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
