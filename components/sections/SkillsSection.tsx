"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress,
  SiPhp, SiMysql, SiMongodb, SiGit,
  SiGithub, SiFigma, SiTailwindcss, SiThreedotjs,
} from "react-icons/si";
import * as Icons from "react-icons/si";
console.log(Icons);

const skills = [
  { name: "HTML5",      Icon: SiHtml5,       color: "#e34f26", desc: "Semantic markup & structure",    level: "Advanced" },
  { name: "CSS3",       Icon: SiCss,        color: "#1572b6", desc: "Modern styling & animations",    level: "Advanced" },
  { name: "JavaScript", Icon: SiJavascript,  color: "#f7df1e", desc: "ES6+ & core language features",  level: "Advanced" },
  { name: "TypeScript", Icon: SiTypescript,  color: "#3178c6", desc: "Typed superset of JS",           level: "Intermediate" },
  { name: "React",      Icon: SiReact,       color: "#61dafb", desc: "Component-driven UIs",           level: "Advanced" },
  { name: "Next.js",   Icon: SiNextdotjs,   color: "#ffffff", desc: "Full-stack React framework",     level: "Intermediate" },
  { name: "Node.js",   Icon: SiNodedotjs,   color: "#339933", desc: "Server-side JavaScript",         level: "Intermediate" },
  { name: "Express",   Icon: SiExpress,     color: "#ffffff", desc: "REST API development",            level: "Intermediate" },
  { name: "PHP",        Icon: SiPhp,         color: "#777bb4", desc: "Server-side scripting",          level: "Intermediate" },
  { name: "MySQL",      Icon: SiMysql,       color: "#4479a1", desc: "Relational database design",     level: "Intermediate" },
  { name: "MongoDB",    Icon: SiMongodb,     color: "#47a248", desc: "NoSQL database",                 level: "Beginner" },
  { name: "Git",        Icon: SiGit,         color: "#f05032", desc: "Version control system",         level: "Advanced" },
  { name: "GitHub",     Icon: SiGithub,      color: "#ffffff", desc: "Code hosting & collaboration",   level: "Advanced" },
  { name: "Figma",      Icon: SiFigma,       color: "#f24e1e", desc: "UI/UX design & prototyping",     level: "Intermediate" },
  { name: "Tailwind",   Icon: SiTailwindcss, color: "#06b6d4", desc: "Utility-first CSS",              level: "Advanced" },
  { name: "Three.js",  Icon: SiThreedotjs,  color: "#ffffff", desc: "3D web graphics",                level: "Beginner" },
];

const levelColor: Record<string, string> = {
  Advanced:     "#22c55e",
  Intermediate: "var(--red-primary)",
  Beginner:     "#f59e0b",
};

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-32 px-6 grid-bg">
      <div className="ambient-red w-80 h-80 top-1/4 left-1/4 opacity-10" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="section-label">02 — Skills</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, var(--red-primary), transparent)" }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="section-title text-white mb-16"
        >
          TECH
          <br />
          <span style={{ color: "var(--red-primary)" }}>STACK</span>
        </motion.h2>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="skill-card group"
            >
              {/* Icon */}
              <skill.Icon
                size={36}
                color={skill.color}
                className="transition-transform duration-300 group-hover:scale-110 relative z-10"
              />

              {/* Name */}
              <span
                className="relative z-10"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.08em",
                  color: "var(--text-gray)",
                  textAlign: "center",
                }}
              >
                {skill.name}
              </span>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(5,5,5,0.93)", zIndex: 2 }}
              >
                <skill.Icon size={22} color={skill.color} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "white", fontWeight: 700, textAlign: "center" }}>
                  {skill.name}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.52rem", color: "var(--text-gray)", textAlign: "center", lineHeight: 1.4 }}>
                  {skill.desc}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.52rem", color: levelColor[skill.level], letterSpacing: "0.15em", marginTop: "2px" }}>
                  {skill.level.toUpperCase()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex items-center gap-6 mt-10"
        >
          {Object.entries(levelColor).map(([level, color]) => (
            <div key={level} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-gray)", letterSpacing: "0.15em" }}>
                {level.toUpperCase()}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}