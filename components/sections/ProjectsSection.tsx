"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-featured online store with cart, payments, and admin dashboard. Built with Next.js and Stripe integration.",
    tech: ["Next.js", "TypeScript", "Stripe", "Prisma", "PostgreSQL"],
    github: "#",
    demo: "#",
    color: "#ff2d2d",
    number: "01",
  },
  {
    title: "Task Management App",
    description: "Real-time collaborative project manager with drag-and-drop boards, team features, and notifications.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind"],
    github: "#",
    demo: "#",
    color: "#ff4d4d",
    number: "02",
  },
  {
    title: "Developer Portfolio",
    description: "A premium portfolio website featuring 3D interactions, smooth animations, and a cyberpunk aesthetic.",
    tech: ["Next.js", "Three.js", "Framer Motion", "GSAP", "TypeScript"],
    github: "#",
    demo: "#",
    color: "#ff2d2d",
    number: "03",
  },
  {
    title: "Weather Dashboard",
    description: "Beautiful weather application with animated maps, forecasts, and location-based data from OpenWeather API.",
    tech: ["React", "OpenWeather API", "Chart.js", "CSS3"],
    github: "#",
    demo: "#",
    color: "#ff4d4d",
    number: "04",
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="ambient-red w-96 h-96 bottom-1/4 right-0 opacity-10" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="section-label">03 — Projects</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, var(--red-primary), transparent)" }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="section-title text-white mb-16"
        >
          MY
          <br />
          <span style={{ color: "var(--red-primary)" }}>WORK</span>
        </motion.h2>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
              className="project-card group"
            >
              {/* Project image placeholder */}
              <div
                className="w-full h-48 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, #0d0d0d 0%, #1a0808 100%)`,
                }}
              >
                {/* Number watermark */}
                <div
                  className="absolute -right-4 -bottom-8 select-none"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "8rem",
                    color: "rgba(255,45,45,0.08)",
                    lineHeight: 1,
                  }}
                >
                  {project.number}
                </div>

                {/* Grid lines overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "linear-gradient(rgba(255,45,45,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,45,0.1) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />

                {/* Project title overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.8rem",
                      color: "rgba(255,255,255,0.15)",
                      letterSpacing: "0.1em",
                      textAlign: "center",
                      padding: "0 20px",
                    }}
                  >
                    {project.title.toUpperCase()}
                  </span>
                </div>

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4"
                  style={{ background: "rgba(255,45,45,0.15)" }}
                >
                  <a href={project.github} className="btn-outline !py-2 !px-4 flex items-center gap-2 text-xs">
                    <Github size={12} /> GitHub
                  </a>
                  <a href={project.demo} className="btn-primary !py-2 !px-4 flex items-center gap-2 text-xs">
                    <ExternalLink size={12} /> Live Demo
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", letterSpacing: "0.05em", lineHeight: 1 }}>
                    {project.title}
                  </h3>
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href={project.github} style={{ color: "var(--text-gray)" }} className="hover:text-white transition-colors">
                      <Github size={16} />
                    </a>
                    <a href={project.demo} style={{ color: "var(--text-gray)" }} className="hover:text-white transition-colors">
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex justify-center mt-12"
        >
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2">
            <Github size={14} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
