import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Globe } from "lucide-react";
import { useLanguage } from "@/shared/i18n/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Briefcase,
      label: t.about.currentRoleLabel,
      value: t.about.currentRoleValue,
      meta: t.about.currentRoleMeta,
    },
    {
      icon: GraduationCap,
      label: t.about.educationLabel,
      value: t.about.educationValue,
      meta: t.about.educationMeta,
    },
    {
      icon: Award,
      label: t.about.certificationsLabel,
      value: t.about.certificationsValue,
      meta: t.about.certificationsMeta,
    },
    {
      icon: Globe,
      label: t.about.languagesLabel,
      value: t.about.languagesValue,
      meta: t.about.languagesMeta,
    },
  ];

  return (
    <section id="about" className="section-padding border-b border-border">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs text-primary tracking-[0.16em] uppercase mb-2">
            01 / {t.nav.about}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {t.about.titleStart} {t.about.titleHighlight}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="bg-card border border-border rounded-lg p-7 md:p-10"
        >
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8">
            {t.about.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border">
            {highlights.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <item.icon className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
