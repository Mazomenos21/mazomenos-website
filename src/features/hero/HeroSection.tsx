import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, MapPin, GraduationCap, ArrowDown, Download } from "lucide-react";
import avatarImg from "./assets/avatar.jpg";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { SITE_LINKS } from "@/shared/lib/constants";

const HeroSection = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) setIsFullscreen(false);
        else setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen]);

  const handleClose = () => {
    setIsFullscreen(false);
    setIsOpen(false);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center px-6 md:px-12 lg:px-24 pt-28 pb-16 border-b border-border"
    >
      <div className="max-w-3xl mx-auto w-full text-center">
        <div className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-8 rounded-full overflow-hidden border border-border">
          <button
            type="button"
            aria-label={t.hero.openAvatarAria}
            onClick={() => setIsOpen(true)}
            className="w-full h-full block cursor-zoom-in"
          >
            <img
              ref={imageRef}
              src={avatarImg}
              alt="Stiven Mazo"
              width={112}
              height={112}
              decoding="sync"
              {...({ fetchpriority: "high" } as React.ImgHTMLAttributes<HTMLImageElement>)}
              className="w-full h-full object-cover"
            />
          </button>
        </div>

        <p className="text-primary font-mono text-xs tracking-[0.16em] uppercase mb-4">
          {t.hero.role}
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight">
          Stiven Mazo<span className="text-primary">.</span>
        </h1>

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          {t.hero.summary}
        </p>

        <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground mb-10">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              {t.hero.location}
            </span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <a
                href={SITE_LINKS.politecnico}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                {t.hero.undergrad}
              </a>
              <span className="font-mono text-xs text-muted-foreground/75">
                ({t.hero.undergradYears})
              </span>
            </span>
          </div>

          <a
            href={SITE_LINKS.uniminuto}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>{t.hero.specialization}</span>
            <span className="text-border">·</span>
            <span className="text-foreground font-medium">{t.hero.specializationUniversity}</span>
            <span className="font-mono text-xs text-primary">({t.hero.specializationBadge})</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_LINKS.cv}
            download={SITE_LINKS.cvFilename}
            aria-label={t.hero.downloadCvAria}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-primary text-primary-foreground hover:opacity-90 transition-opacity text-sm font-semibold"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            {t.hero.downloadCv}
          </a>
          <a
            href={SITE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-border bg-card text-foreground hover:border-primary/60 hover:text-primary transition-colors text-sm font-medium"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-border bg-card text-foreground hover:border-primary/60 hover:text-primary transition-colors text-sm font-medium"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            aria-label={t.nav.about}
            className="text-muted-foreground hover:text-primary transition-colors p-2"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="hero-image-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            aria-modal={true}
            role="dialog"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                if (isFullscreen) setIsFullscreen(false);
                else handleClose();
              }
            }}
          >
            <div className="absolute inset-0 bg-black/75" />

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={
                "relative mx-4 rounded-lg overflow-hidden border border-border z-10 " +
                (isFullscreen
                  ? "fixed inset-0 m-0 flex items-center justify-center bg-black rounded-none border-0"
                  : "max-w-[90vw] max-h-[90vh] w-auto")
              }
            >
              <div className="absolute top-4 right-4 z-20 flex gap-2">
                <button
                  type="button"
                  aria-label={isFullscreen ? t.hero.minimizeAvatarAria : t.hero.expandAvatarAria}
                  onClick={() => setIsFullscreen((s) => !s)}
                  className="bg-black/60 hover:bg-black/80 text-white border border-white/20 rounded px-2.5 py-1 text-sm"
                >
                  {isFullscreen ? "▣" : "▢"}
                </button>

                <button
                  type="button"
                  aria-label={t.hero.closeAvatarAria}
                  onClick={handleClose}
                  className="bg-black/60 hover:bg-black/80 text-white border border-white/20 rounded px-2.5 py-1 text-sm"
                >
                  ×
                </button>
              </div>

              <img
                src="https://avatars.githubusercontent.com/u/114029629?v=4&s=460"
                alt="Stiven Mazo"
                className={
                  "bg-black " +
                  (isFullscreen ? "w-full h-full object-cover" : "w-full h-full object-contain max-h-[80vh]")
                }
                onClick={() => setIsFullscreen((s) => !s)}
                style={{ cursor: isFullscreen ? "zoom-out" : "zoom-in" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;
