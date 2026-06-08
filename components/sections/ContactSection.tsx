"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, Facebook } from "lucide-react";

const socials = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/",
    color: "rgba(255,255,255,0.9)",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/",
    color: "#0A66C2",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/jamescbrer9",
    color: "#1877F2",
  },
];

const contacts = [
  { icon: Mail,    label: "Email",    value: "james@example.com" },
  { icon: Phone,   label: "Phone",    value: "+63 912 345 6789" },
  { icon: MapPin,  label: "Location", value: "Philippines" },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="ambient-red w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

      <div className="max-w-3xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="section-label">05 — Contact</span>
          <div
            className="flex-1 h-px"
            style={{ background: "linear-gradient(90deg, var(--red-primary), transparent)" }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="section-title text-white mb-6 text-center"
        >
          GET IN
          <br />
          <span style={{ color: "var(--red-primary)" }}>TOUCH</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-400 leading-relaxed text-center mb-16"
          style={{ fontSize: "0.95rem" }}
        >
          Have a project in mind or want to collaborate? I&apos;m always open to
          discussing new opportunities and creative ideas. Reach out through any
          of the channels below.
        </motion.p>

        {/* Contact info cards — centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-6 mb-16"
        >
          {contacts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-4 glass clip-corner-sm px-6 py-4 flex-1"
            >
              <div
                className="w-10 h-10 flex items-center justify-center clip-corner-sm flex-shrink-0"
                style={{
                  background: "var(--red-dim)",
                  border: "1px solid var(--dark-border)",
                }}
              >
                <Icon size={16} style={{ color: "var(--red-primary)" }} />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.55rem",
                    color: "var(--text-gray)",
                    letterSpacing: "0.2em",
                    marginBottom: "2px",
                  }}
                >
                  {label.toUpperCase()}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "white",
                  }}
                >
                  {value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="line-red mb-16"
        />

        {/* Social links — large icon buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex justify-center gap-8"
        >
          {socials.map(({ icon: Icon, label, href, color }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 + i * 0.1 }}
              whileHover={{ y: -6, scale: 1.08 }}
              className="flex flex-col items-center gap-3 group"
              style={{ cursor: "none" }}
            >
              <div
                className="w-16 h-16 flex items-center justify-center clip-corner"
                style={{
                  background: "var(--red-dim)",
                  border: "1px solid var(--dark-border)",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = color;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${color}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--dark-border)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <Icon size={26} style={{ color }} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  color: "var(--text-gray)",
                }}
              >
                {label.toUpperCase()}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}