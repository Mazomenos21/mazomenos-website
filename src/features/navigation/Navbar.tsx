import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguage } from "@/shared/i18n/LanguageContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, toggleLang, t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: "#hero" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.techStack, href: "#techstack" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled ? "bg-background/95 border-b border-border" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          aria-label={t.nav.brandAria}
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          SM<span className="text-primary">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.switchLangAria}
            className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-2.5 py-1 text-xs font-mono text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span className={lang === "es" ? "text-primary font-semibold" : "text-muted-foreground"}>ES</span>
            <span className="text-muted-foreground/50">/</span>
            <span className={lang === "en" ? "text-primary font-semibold" : "text-muted-foreground"}>EN</span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.switchLangAria}
            className="inline-flex items-center gap-1 rounded border border-border bg-card px-2 py-1 text-xs font-mono text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label={t.nav.toggleMenu}
            aria-expanded={mobileOpen}
          >
            <span className={`block w-5 h-0.5 bg-foreground transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-transform duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <div className="flex items-center gap-2 pt-3 border-t border-border w-full justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setLang("es");
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-1 rounded text-xs font-mono border transition-colors ${
                    lang === "es"
                      ? "bg-primary text-primary-foreground border-primary font-medium"
                      : "bg-card text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLang("en");
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-1 rounded text-xs font-mono border transition-colors ${
                    lang === "en"
                      ? "bg-primary text-primary-foreground border-primary font-medium"
                      : "bg-card text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
