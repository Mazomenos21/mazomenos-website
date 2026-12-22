import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const TechSolarSystem = lazy(() => import("@/components/TechSolarSystem"));

const TechStackPlaceholder = () => (
  <section id="techstack" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-2">
        Tech <span className="text-gradient">Stack</span>
      </h2>
      <div className="w-16 h-1 bg-primary rounded-full mb-4" />
      <p className="text-muted-foreground mb-8 text-sm">
        Explore my tech universe — drag to rotate, scroll to zoom
      </p>
      <div
        className="relative w-full rounded-2xl overflow-hidden glass flex items-center justify-center"
        style={{ height: "600px" }}
      >
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  </section>
);

const DeferredTechSolarSystem = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof window !== "undefined" && window.location.hash === "#techstack"
  );

  useEffect(() => {
    if (shouldLoad) return;

    const onHashChange = () => {
      if (window.location.hash === "#techstack") {
        setShouldLoad(true);
      }
    };
    window.addEventListener("hashchange", onHashChange);

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return () => window.removeEventListener("hashchange", onHashChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [shouldLoad]);

  return (
    <div ref={containerRef}>
      {shouldLoad ? (
        <Suspense fallback={<TechStackPlaceholder />}>
          <TechSolarSystem />
        </Suspense>
      ) : (
        <TechStackPlaceholder />
      )}
    </div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DeferredTechSolarSystem />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
