import { motion } from "framer-motion";
import { Github, ArrowUpRight, Lock, Globe } from "lucide-react";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { featuredProject, openSourceProjects, languageColors } from "./projectsData";

const ProjectsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section-padding border-b border-border">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs text-primary tracking-[0.16em] uppercase mb-2">
            03 / {t.nav.projects}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {t.projects.titleStart} {t.projects.titleHighlight}
          </h2>
        </motion.div>

        {/* Featured Institutional Production Solution (Private Source) */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="bg-card border border-primary/40 rounded-lg p-7 md:p-8 mb-10 hover:border-primary/70 transition-colors duration-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 font-mono text-[11px] uppercase tracking-wider">
                <span className="text-primary font-medium">{t.projects.featuredEyebrow}</span>
                <span className="text-border">·</span>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Lock className="w-3 h-3 text-primary" aria-hidden="true" />
                  {t.projects.privateBadge}
                </span>
                <span className="text-border">·</span>
                <span className="text-foreground">{t.projects.liveBadge} · {featuredProject.year}</span>
              </div>

              <p className="text-xs font-mono text-muted-foreground mb-1.5">
                {t.projects.featured.institution}
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-3">
                {t.projects.featured.title}
              </h3>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5 max-w-2xl">
                {t.projects.featured.description}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {t.projects.featured.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 md:border-l md:border-border md:pl-6 flex flex-col justify-between gap-5 h-full">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
                  <Globe className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span className="break-all">{featuredProject.domain}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t.projects.privateNote}
                </p>
              </div>

              <a
                href={featuredProject.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.projects.visitSiteAria(t.projects.featured.title)}
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity w-full md:w-auto"
              >
                {t.projects.visitSite}
                <ArrowUpRight
                  className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Open Source GitHub Repositories */}
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-4">
          {t.projects.openSourceEyebrow}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {openSourceProjects.map((project, i) => {
            const localized = t.projects.items[project.name];
            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-card border border-border rounded-lg p-6 flex flex-col justify-between hover:border-primary/50 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: languageColors[project.language] || "#999" }}
                      />
                      <span>{project.language}</span>
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.projects.openRepoAria(project.name)}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {localized.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {localized.tags.map((tag) => (
                      <span key={tag} className="text-[11px] font-mono text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.projects.viewCodeAria(project.name)}
                    className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-medium shrink-0"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.projects.viewCode}
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
