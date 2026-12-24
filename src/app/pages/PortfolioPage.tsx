import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Navbar from "@/features/navigation/Navbar";
import HeroSection from "@/features/hero/HeroSection";
import AboutSection from "@/features/about/AboutSection";
import ProjectsSection from "@/features/projects/ProjectsSection";
import ContactSection from "@/features/contact/ContactSection";
import { useLanguage } from "@/shared/i18n/LanguageContext";

const TechSolarSystem = lazy(() => import("@/features/tech-stack/TechSolarSystem"));

const TechStackPlaceholder = () => {
  const { t } = useLanguage();
  return (
    <section id="techstack" className="section-padding border-b border-border">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-xs text-primary tracking-[0.16em] uppercase mb-2">
          02 / {t.nav.techStack}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t.tech.titleStart} {t.tech.titleHighlight}
        </h2>
        <p className="text-muted-foreground mb-8 text-sm">
          {t.tech.subtitle}
        </p>
        <div
          className="relative w-full rounded-lg overflow-hidden bg-[#09090b] border border-border flex items-center justify-center"
          style={{ height: "600px" }}
        >
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    </section>
  );
};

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

const PortfolioPage = () => {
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

export default PortfolioPage;
