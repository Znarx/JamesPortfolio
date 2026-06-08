"use client";
import { useState, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificateSection from "@/components/sections/Certificatesection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/ui/Footer";

// Lazy load Three.js background to avoid SSR issues
const ThreeBackground = lazy(() => import("@/components/three/ThreeBackground"));

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {/* Custom cursor */}
      <Cursor />

      {/* Loading screen */}
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Main site */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative min-h-screen"
      >
        {/* Three.js background */}
        {loaded && (
          <Suspense fallback={null}>
            <ThreeBackground />
          </Suspense>
        )}

        {/* Content layers */}
        <div className="relative z-10">
          <Navbar />
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificateSection />
          <ContactSection />
          <Footer />
        </div>
      </motion.main>
    </>
  );
}