import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

// Three.js/drei (~1MB) is below the fold: load it as a separate chunk so it
// doesn't block first paint / LCP on the initial bundle.
const TechSolarSystem = lazy(() => import("@/components/TechSolarSystem"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <Suspense
        fallback={
          <section id="techstack" className="section-padding" aria-hidden="true">
            <div className="max-w-7xl mx-auto">
              <div className="relative w-full rounded-2xl overflow-hidden glass" style={{ height: "600px" }}>
                <div className="absolute inset-0 flex items-center justify-center bg-card">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              </div>
            </div>
          </section>
        }
      >
        <TechSolarSystem />
      </Suspense>
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

export default Index;
