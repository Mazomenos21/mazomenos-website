import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const projects = [
  {
    name: "Remota_Jenkins",
    language: "Java",
    url: "https://github.com/Mazomenos21/Remota_Jenkins",
  },
  {
    name: "help-desk",
    language: "Laravel",
    url: "https://github.com/Mazomenos21/help-desk",
  },
  {
    name: "Vouchers",
    language: "Next.js",
    url: "https://github.com/Mazomenos21/test-cami",
  },
] as const;

const languageColors: Record<string, string> = {
  Java: "#E59A24",
  JavaScript: "#EAB308",
  Python: "#6EA8D6",
  Laravel: "#D95D4E",
  "Next.js": "#ECEAE4",
};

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project, i) => {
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
