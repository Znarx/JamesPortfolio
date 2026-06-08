"use client";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t" style={{ borderColor: "var(--dark-border)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 flex items-center justify-center clip-corner-sm" style={{ background: "var(--red-primary)" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}>JC</span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-gray)", letterSpacing: "0.2em" }}>
            JAMES CABRERA © 2025
          </span>
        </div>

        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-gray)", letterSpacing: "0.15em" }}>
          BUILT WITH NEXT.JS + FRAMER MOTION + THREE.JS
        </p>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 flex items-center justify-center clip-corner-sm transition-all"
          style={{
            border: "1px solid var(--dark-border)",
            background: "transparent",
            cursor: "none",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--red-primary)";
            (e.currentTarget as HTMLButtonElement).style.background = "var(--red-dim)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--dark-border)";
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
          }}
        >
          <ArrowUp size={14} style={{ color: "var(--red-primary)" }} />
        </button>
      </div>
    </footer>
  );
}
