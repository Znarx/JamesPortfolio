"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Layers, Zap } from "lucide-react";
import Image from "next/image";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 50;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Code2, label: "Projects Completed", value: 10, suffix: "+" },
    { icon: Layers, label: "Technologies Used", value: 15, suffix: "+" },
    { icon: Zap, label: "Years Learning", value: 2, suffix: "+" },
  ];

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="ambient-red w-80 h-80 top-1/2 right-0 opacity-15" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="section-label">01 — About Me</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, var(--red-primary), transparent)" }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto">
              {/* Main image card */}
              <div
                className="w-full aspect-[3/4] glass-strong clip-corner overflow-hidden glow-red"
                style={{ position: "relative" }}
              >
                {/* ── PROFILE IMAGE ── */}
                <Image
                  src="/profile.jpg"
                  alt="James Cabrera"
                  fill
                  className="object-cover object-top"
                  priority
                />

                {/* Gradient overlay — fades bottom so corner accents stay visible */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 60%, rgba(13,13,13,0.7) 100%)",
                  }}
                />

                {/* Scan-line texture */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,45,45,0.03) 2px, rgba(255,45,45,0.03) 4px)",
                  }}
                />

                {/* Name + role badge pinned to bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-4 flex flex-col items-center gap-1"
                  style={{ zIndex: 2 }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.2rem",
                      letterSpacing: "0.05em",
                      color: "white",
                      textShadow: "0 2px 8px rgba(0,0,0,0.8)",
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
                    FULL STACK DEVELOPER
                  </p>
                </div>

                {/* Corner accents */}
                <div
                  className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2"
                  style={{ borderColor: "var(--red-primary)", zIndex: 2 }}
                />
                <div
                  className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2"
                  style={{ borderColor: "var(--red-primary)", zIndex: 2 }}
                />
              </div>

              {/* Floating status card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-8 top-1/3 glass clip-corner-sm p-4 w-40"
              >
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    color: "var(--red-primary)",
                    letterSpacing: "0.2em",
                    marginBottom: "4px",
                  }}
                >
                  STATUS
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#22c55e", boxShadow: "0 0 6px #22c55e" }}
                  />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "white" }}>
                    Open to work
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-8"
          >
            <h2 className="section-title text-white">
              WHO
              <br />
              <span style={{ color: "var(--red-primary)" }}>AM I?</span>
            </h2>

            <div className="flex flex-col gap-4 text-gray-400 leading-relaxed" style={{ fontSize: "0.95rem" }}>
              <p>
                Hi, I&apos;m <span style={{ color: "white", fontWeight: 600 }}>James Cabrera</span> — a passionate Web Developer with a strong foundation in modern web technologies and a growing interest in UI/UX design.
              </p>
              <p>
                I enjoy building responsive, interactive, and visually engaging applications that deliver exceptional user experiences. I believe that the best interfaces are both beautiful and functional.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m exploring design trends, experimenting with creative web technologies, and constantly pushing the boundaries of what&apos;s possible on the web.
              </p>
            </div>

            {/* Horizontal divider */}
            <div className="line-red" />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map(({ icon: Icon, label, value, suffix }) => (
                <div key={label} className="flex flex-col gap-2">
                  <Icon size={16} style={{ color: "var(--red-primary)" }} />
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2.5rem",
                      color: "var(--red-primary)",
                      lineHeight: 1,
                    }}
                  >
                    <Counter target={value} suffix={suffix} />
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      color: "var(--text-gray)",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {label.toUpperCase()}
                  </p>
                </div>
              ))}
            </div>

            <button
              className="btn-primary self-start flex items-center gap-2"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}