import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUpRight, Download, Mail } from "lucide-react";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { SITE_LINKS } from "@/shared/lib/constants";

const ContactSection = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs text-primary tracking-[0.16em] uppercase mb-2">
            04 / {t.nav.contact}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.contact.titleStart}
            <span className="text-primary">?</span>
          </h2>

          <p className="text-muted-foreground mb-6 max-w-lg mx-auto leading-relaxed">
            {t.contact.description}
          </p>

          <a
            href={`mailto:${SITE_LINKS.email}`}
            aria-label={t.contact.emailAria}
            className="inline-flex items-center gap-2 font-mono text-sm text-foreground hover:text-primary transition-colors mb-10"
          >
            <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
            {SITE_LINKS.email}
          </a>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-7 py-3 rounded bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              {t.contact.linkedin}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-7 py-3 rounded bg-card border border-border text-foreground text-sm font-medium hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              {t.contact.github}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.cv}
              download={SITE_LINKS.cvFilename}
              aria-label={t.hero.downloadCvAria}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded bg-card border border-border text-foreground text-sm font-medium hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {t.contact.downloadCv}
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="mt-20 pt-8 border-t border-border text-center">
        <p className="text-xs font-mono text-muted-foreground">
          {t.contact.footer(year)}
        </p>
      </footer>
    </section>
  );
};

export default ContactSection;
