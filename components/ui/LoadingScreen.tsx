"use client";
import { useEffect, useRef, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "reveal" | "exit">("loading");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setPhase("reveal"), 200);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (phase === "reveal") {
      setTimeout(() => setPhase("exit"), 2200);
    }
    if (phase === "exit") {
      setTimeout(onComplete, 800);
    }
  }, [phase, onComplete]);

  const lines = [
    { text: "WELCOME", delay: 0 },
    { text: "TO MY", delay: 0.15 },
    { text: "PORTFOLIO", delay: 0.3 },
  ];

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-700 ${
        phase === "exit" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Red ambient */}
      <div className="ambient-red w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40" />

      {phase === "loading" && (
        <div className="flex flex-col items-center gap-8 z-10">
          {/* Logo mark */}
          <div
            className="w-16 h-16 border-2 clip-corner flex items-center justify-center"
            style={{ borderColor: "var(--red-primary)" }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--red-primary)" }}>JC</span>
          </div>

          {/* Progress bar */}
          <div className="w-64 flex flex-col gap-3">
            <div className="flex justify-between">
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--red-primary)" }}>
                INITIALIZING
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-gray)" }}>
                {Math.min(Math.round(progress), 100)}%
              </span>
            </div>
            <div className="w-full h-px bg-gray-800 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full transition-all duration-100"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                  background: "linear-gradient(90deg, var(--red-primary), var(--red-secondary))",
                  boxShadow: "0 0 10px var(--red-primary)",
                }}
              />
            </div>
          </div>

          {/* Status text */}
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.4em",
              color: "rgba(156,163,175,0.5)",
              textTransform: "uppercase",
            }}
          >
            Loading assets...
          </span>
        </div>
      )}

      {phase === "reveal" && (
        <div className="flex flex-col items-center gap-2 z-10 text-center">
          {lines.map(({ text, delay }) => (
            <div
              key={text}
              className="overflow-hidden"
              style={{
                animation: `slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s both`,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3rem, 10vw, 8rem)",
                  letterSpacing: "0.1em",
                  color: text === "PORTFOLIO" ? "var(--red-primary)" : "white",
                  display: "block",
                  lineHeight: 1,
                  textShadow: text === "PORTFOLIO" ? "0 0 40px rgba(255,45,45,0.6)" : "none",
                }}
              >
                {text}
              </span>
            </div>
          ))}

          <div
            style={{
              animation: "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both",
              marginTop: "1.5rem",
            }}
          >
            <div className="line-red w-32 mx-auto mb-4" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.5em",
                color: "var(--text-gray)",
                textTransform: "uppercase",
              }}
            >
              JAMES CABRERA
            </span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
