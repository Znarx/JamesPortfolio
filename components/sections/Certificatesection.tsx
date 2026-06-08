"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Award, X, ZoomIn } from "lucide-react";
import BounceCards from "@/components/ui/Bouncecards";

const ALL_CERTIFICATES = [
  { src: "/Full%20stack%20Java%20Development.png",             label: "Full Stack Java Development",             type: "image" },
  { src: "/Introduction%20to%20Artificial%20Intellegence.png", label: "Introduction to Artificial Intelligence", type: "image" },
  { src: "/Introduction%20to%20Cloud%20Computing.png",         label: "Introduction to Cloud Computing",         type: "image" },
  { src: "/Introduction%20to%20Cyber%20Security.png",          label: "Introduction to Cyber Security",          type: "image" },
  { src: "/Introduction%20to%20Flutter%20Course.png",          label: "Introduction to Flutter Course",          type: "image" },
  { src: "/Introduction%20to%20SQL.png",                       label: "Introduction to SQL",                     type: "image" },
];

const PAGE_SIZE = 5;

const transformStyles = [
  "rotate(8deg) translate(-260px)",
  "rotate(3deg) translate(-130px)",
  "rotate(-4deg)",
  "rotate(-8deg) translate(130px)",
  "rotate(4deg) translate(260px)",
];

export default function CertificateSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightbox, setLightbox] = useState<null | { src: string; label: string; type: string }>(null);

  const totalPages = Math.ceil(ALL_CERTIFICATES.length / PAGE_SIZE);
  const pageCerts = ALL_CERTIFICATES.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const pageImages = pageCerts.map((c) => c.src);

  const goNext = () => { setDirection(1);  setPage((p) => (p + 1) % totalPages); };
  const goPrev = () => { setDirection(-1); setPage((p) => (p - 1 + totalPages) % totalPages); };

  const handleCardClick = (idx: number) => {
    const cert = pageCerts[idx];
    if (cert.type === "pdf") {
      window.open(cert.src, "_blank");
    } else {
      setLightbox(cert);
    }
  };

  const slideVariants = {
    enter:  (dir: number) => ({ opacity: 0, x: dir > 0 ?  140 : -140 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
    exit:   (dir: number) => ({ opacity: 0, x: dir > 0 ? -140 :  140, transition: { duration: 0.35 } }),
  };

  return (
    <section id="certificates" className="relative py-32 px-6 overflow-hidden">
      {/* Ambient glows */}
      <div className="ambient-red w-[600px] h-[600px] top-1/3 left-0 opacity-10" />
      <div className="ambient-red w-[500px] h-[500px] bottom-1/4 right-0 opacity-10" />

      {/* Scan-line texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,45,45,0.015) 3px, rgba(255,45,45,0.015) 6px)",
        }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="section-label">04 — Certificates</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, var(--red-primary), transparent)" }} />
        </motion.div>

        {/* ── Title + counter ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-end justify-between mb-4 flex-wrap gap-6"
        >
          <h2 className="section-title text-white leading-none">
            MY<br />
            <span style={{ color: "var(--red-primary)" }}>CERTIFICATES</span>
          </h2>
          <div
            className="flex items-center gap-3 self-end pb-2"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-gray)" }}
          >
            <span style={{ color: "var(--red-primary)", fontSize: "1.1rem" }}>{String(page + 1).padStart(2, "0")}</span>
            <span>/</span>
            <span>{String(totalPages).padStart(2, "0")}</span>
          </div>
        </motion.div>

        {/* ── Subtitle ── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-gray-400 mb-24 max-w-lg"
          style={{ fontSize: "0.95rem", lineHeight: 1.7 }}
        >
          A collection of certifications earned through dedicated learning. Click any card to view the full certificate.
        </motion.p>

        {/* ── BounceCards stage ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative flex flex-col items-center"
        >
          <div className="relative w-full flex items-center justify-center" style={{ minHeight: 520 }}>
            {/* Red glow */}
            <div
              className="absolute w-[700px] h-[360px] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(ellipse, rgba(255,45,45,0.13) 0%, transparent 70%)",
                filter: "blur(50px)",
              }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex items-center justify-center"
              >
                <BounceCards
                  images={pageImages}
                  containerWidth={900}
                  containerHeight={480}
                  animationDelay={0.2}
                  animationStagger={0.12}
                  easeType="elastic.out(1, 0.5)"
                  transformStyles={transformStyles}
                  enableHover
                  onCardClick={handleCardClick}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Labels ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`labels-${page}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex justify-center gap-2 flex-wrap mt-4 px-4"
            >
              {pageCerts.map((cert, i) => (
                <button
                  key={i}
                  onClick={() => handleCardClick(i)}
                  className="flex items-center gap-1.5 px-3 py-1.5 transition-all duration-200"
                  style={{
                    background: "rgba(255,45,45,0.07)",
                    border: "1px solid rgba(255,45,45,0.2)",
                    clipPath: "polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)",
                    cursor: "none",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,45,45,0.18)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,45,45,0.07)")}
                >
                  <Award size={10} style={{ color: "var(--red-primary)", flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.15em", color: "var(--text-gray)", whiteSpace: "nowrap" }}>
                    {cert.label.toUpperCase()}
                  </span>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* ── Navigation ── */}
          <div className="flex items-center gap-6 mt-12">
            <motion.button
              onClick={goPrev}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-3 clip-corner-sm"
              style={{
                background: "var(--red-dim)",
                border: "1px solid var(--dark-border)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                color: "var(--text-gray)",
                cursor: "none",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.borderColor = "var(--red-primary)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.borderColor = "var(--dark-border)")}
            >
              <ChevronLeft size={14} style={{ color: "var(--red-primary)" }} />
              PREV
            </motion.button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > page ? 1 : -1); setPage(i); }}
                  style={{
                    width: i === page ? 24 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === page ? "var(--red-primary)" : "rgba(255,255,255,0.15)",
                    border: "none",
                    cursor: "none",
                    transition: "all 0.3s ease",
                    boxShadow: i === page ? "0 0 8px rgba(255,45,45,0.6)" : "none",
                  }}
                />
              ))}
            </div>

            <motion.button
              onClick={goNext}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-3"
              style={{ cursor: "none" }}
            >
              NEXT
              <ChevronRight size={14} />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ── LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)" }}
            onClick={() => setLightbox(null)}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,45,45,0.02) 3px, rgba(255,45,45,0.02) 6px)",
              }}
            />

            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Corner accents */}
              <div className="absolute -top-px -left-px w-10 h-10 pointer-events-none" style={{ borderTop: "2px solid var(--red-primary)", borderLeft: "2px solid var(--red-primary)" }} />
              <div className="absolute -bottom-px -right-px w-10 h-10 pointer-events-none" style={{ borderBottom: "2px solid var(--red-primary)", borderRight: "2px solid var(--red-primary)" }} />

              {/* Image */}
              <div
                className="w-full overflow-hidden"
                style={{ border: "1px solid rgba(255,45,45,0.3)", borderRadius: 4, boxShadow: "0 0 80px rgba(255,45,45,0.15)" }}
              >
                <img
                  src={lightbox.src}
                  alt={lightbox.label}
                  className="w-full h-auto object-contain"
                  style={{ maxHeight: "78vh", display: "block" }}
                />
              </div>

              {/* Bottom bar */}
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ background: "rgba(13,13,13,0.95)", border: "1px solid rgba(255,45,45,0.2)", borderTop: "none" }}
              >
                <div className="flex items-center gap-3">
                  <Award size={14} style={{ color: "var(--red-primary)" }} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "white" }}>
                    {lightbox.label.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={lightbox.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5"
                    style={{
                      background: "rgba(255,45,45,0.1)",
                      border: "1px solid rgba(255,45,45,0.3)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.55rem",
                      letterSpacing: "0.2em",
                      color: "var(--red-primary)",
                      cursor: "none",
                      textDecoration: "none",
                    }}
                  >
                    <ZoomIn size={10} />
                    OPEN FULL
                  </a>
                  <button
                    onClick={() => setLightbox(null)}
                    className="flex items-center justify-center w-8 h-8"
                    style={{ background: "rgba(255,45,45,0.1)", border: "1px solid rgba(255,45,45,0.3)", color: "var(--red-primary)", cursor: "none" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}