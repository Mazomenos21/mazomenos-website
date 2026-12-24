import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "es";

const STORAGE_KEY = "mazomenos-lang";

export interface Translations {
  nav: {
    home: string;
    about: string;
    techStack: string;
    projects: string;
    contact: string;
    brandAria: string;
    toggleMenu: string;
    switchLangAria: string;
  };
  hero: {
    role: string;
    summary: string;
    location: string;
    undergrad: string;
    undergradYears: string;
    specialization: string;
    specializationUniversity: string;
    specializationBadge: string;
    downloadCv: string;
    downloadCvAria: string;
    openAvatarAria: string;
    expandAvatarAria: string;
    minimizeAvatarAria: string;
    closeAvatarAria: string;
  };
  about: {
    titleStart: string;
    titleHighlight: string;
    bio: string;
    currentRoleLabel: string;
    currentRoleValue: string;
    currentRoleMeta: string;
    educationLabel: string;
    educationValue: string;
    educationMeta: string;
    certificationsLabel: string;
    certificationsValue: string;
    certificationsMeta: string;
    languagesLabel: string;
    languagesValue: string;
    languagesMeta: string;
  };
  tech: {
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    categories: {
      Languages: string;
      Databases: string;
      Frameworks: string;
      Platforms: string;
    };
  };
  projects: {
    titleStart: string;
    titleHighlight: string;
    featuredEyebrow: string;
    openSourceEyebrow: string;
    privateBadge: string;
    liveBadge: string;
    visitSite: string;
    visitSiteAria: (name: string) => string;
    privateNote: string;
    viewCode: string;
    openRepoAria: (name: string) => string;
    viewCodeAria: (name: string) => string;
    featured: {
      institution: string;
      title: string;
      description: string;
      tags: string[];
    };
    items: {
      Remota_Jenkins: {
        description: string;
        tags: string[];
      };
      "help-desk": {
        description: string;
        tags: string[];
      };
      Vouchers: {
        description: string;
        tags: string[];
      };
    };
  };
  contact: {
    titleStart: string;
    description: string;
    linkedin: string;
    github: string;
    downloadCv: string;
    emailAria: string;
    footer: (year: number) => string;
  };
  notFound: {
    message: string;
    backHome: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      techStack: "Tech Stack",
      projects: "Projects",
      contact: "Contact",
      brandAria: "Stiven Mazo - Home",
      toggleMenu: "Toggle menu",
      switchLangAria: "Switch language to Spanish",
    },
    hero: {
      role: "Application Developer & Full-Stack AI Engineer",
      summary:
        "4+ years building scalable web, desktop, and mobile applications, cloud infrastructure across AWS, Azure, and GCP, and automated CI/CD pipelines—now developing Data & AI solutions at Lovelytics.",
      location: "Guarne / Medellín, Colombia",
      undergrad: "Politécnico Colombiano Jaime Isaza Cadavid",
      undergradYears: "2020 – 2025",
      specialization: "Specialization in Artificial Intelligence",
      specializationUniversity: "UNIMINUTO",
      specializationBadge: "Graduation May 2027",
      downloadCv: "Download CV",
      downloadCvAria: "Download Stiven Mazo's CV in PDF format",
      openAvatarAria: "Open profile photo in enlarged view",
      expandAvatarAria: "Expand image",
      minimizeAvatarAria: "Minimize image",
      closeAvatarAria: "Close enlarged view",
    },
    about: {
      titleStart: "About",
      titleHighlight: "Me",
      bio: "I'm Stiven Mazo, a Computer Engineer and Application Developer with 4+ years of experience shipping production software, Kubernetes/Terraform infrastructure, and CI/CD automation across AWS, Azure, and GCP. At Lovelytics I integrate enterprise Data & AI workflows, backed by Anthropic's Claude Developer Certification and completed coursework in the Specialization in Artificial Intelligence at UNIMINUTO (conferral May 2027). Previously at Total Civil Construction I cut release cycles by 70%, sped up Terraform provisioning by 60%, and improved SQL Server query performance by 35%.",
      currentRoleLabel: "Current Role",
      currentRoleValue: "Lovelytics · Data & AI Solutions",
      currentRoleMeta: "Apr 2026 – Present · Remote",
      educationLabel: "Education",
      educationValue: "AI Specialization · UNIMINUTO",
      educationMeta: "Coursework complete · Degree May 2027",
      certificationsLabel: "Certifications",
      certificationsValue: "Claude Developer Certified",
      certificationsMeta: "Anthropic · Google Data Analytics · SENA",
      languagesLabel: "Languages",
      languagesValue: "Spanish · English",
      languagesMeta: "Native · Professional working proficiency",
    },
    tech: {
      titleStart: "Tech",
      titleHighlight: "Stack",
      subtitle: "Explore my tech universe — drag to rotate, scroll to zoom",
      categories: {
        Languages: "Languages",
        Databases: "Databases",
        Frameworks: "Frameworks",
        Platforms: "Platforms",
      },
    },
    projects: {
      titleStart: "Featured",
      titleHighlight: "Projects",
      featuredEyebrow: "Production Solution · Institutional",
      openSourceEyebrow: "Open Source · GitHub",
      privateBadge: "Private Source",
      liveBadge: "Live",
      visitSite: "Visit Live Site",
      visitSiteAria: (name) => `Visit live production site for ${name}`,
      privateNote:
        "Source code is kept private under institutional ownership. You can explore the live platform directly.",
      viewCode: "View Code",
      openRepoAria: (name) => `Open ${name} repository on GitHub`,
      viewCodeAria: (name) => `View source code for ${name} on GitHub`,
      featured: {
        institution: "Centro Cultural Colombo Americano",
        title: "Colombo 250 — The Secret of 250 Years",
        description:
          "Gamified Escape Room and interactive cultural web platform celebrating 250 years of American history (1776–2026). Built as a production institutional solution for students, educators, and the general public.",
        tags: ["Institutional Solution", "Gamification", "EdTech", "Web Platform"],
      },
      items: {
        Remota_Jenkins: {
          description:
            "CI/CD automation pipeline with Jenkins for remote deployment and continuous integration workflows in Java-based applications.",
          tags: ["CI/CD", "Automation", "DevOps"],
        },
        "help-desk": {
          description:
            "IT Help Desk management system for tracking and resolving support tickets, designed for IT department operations.",
          tags: ["IT Support", "Ticketing", "Management"],
        },
        Vouchers: {
          description:
            "Voucher management system for creating, distributing, and redeeming promotional vouchers in e-commerce platforms.",
          tags: ["E-commerce", "Promotions", "Next.js"],
        },
      },
    },
    contact: {
      titleStart: "Shall we talk",
      description:
        "Open to Application Development, Full-Stack AI, Data, and Cloud/DevOps opportunities or collaborations. Feel free to reach out directly or download my full resume.",
      linkedin: "Connect on LinkedIn",
      github: "View GitHub",
      downloadCv: "Download CV (PDF)",
      emailAria: "Send an email to stivenmazo050@gmail.com",
      footer: (year) => `© ${year} Stiven Mazo · Guarne / Medellín, Colombia`,
    },
    notFound: {
      message: "Oops! Page not found",
      backHome: "Return to Home",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      techStack: "Tecnologías",
      projects: "Proyectos",
      contact: "Contacto",
      brandAria: "Stiven Mazo - Inicio",
      toggleMenu: "Abrir o cerrar menú",
      switchLangAria: "Cambiar idioma a inglés",
    },
    hero: {
      role: "Application Developer & Full-Stack AI Engineer",
      summary:
        "Más de 4 años construyendo aplicaciones web, de escritorio y móviles, infraestructura en AWS, Azure y GCP y pipelines CI/CD automatizados. Actualmente desarrollo soluciones de Datos e IA en Lovelytics.",
      location: "Guarne / Medellín, Colombia",
      undergrad: "Politécnico Colombiano Jaime Isaza Cadavid",
      undergradYears: "2020 – 2025",
      specialization: "Especialización en Inteligencia Artificial",
      specializationUniversity: "UNIMINUTO",
      specializationBadge: "Grado mayo 2027",
      downloadCv: "Descargar CV",
      downloadCvAria: "Descargar el CV de Stiven Mazo en formato PDF",
      openAvatarAria: "Abrir imagen en vista ampliada",
      expandAvatarAria: "Expandir imagen",
      minimizeAvatarAria: "Minimizar imagen",
      closeAvatarAria: "Cerrar vista ampliada",
    },
    about: {
      titleStart: "Sobre",
      titleHighlight: "Mí",
      bio: "Soy Stiven Mazo, ingeniero informático y desarrollador de aplicaciones con más de 4 años de experiencia entregando software en producción, infraestructura con Kubernetes/Terraform y automatización CI/CD en AWS, Azure y GCP. En Lovelytics integro flujos empresariales de Datos e IA, respaldado por la certificación Claude Developer de Anthropic y la cursada completa de la Especialización en Inteligencia Artificial en UNIMINUTO (grado en mayo de 2027). Anteriormente en Total Civil Construction reduje ciclos de release un 70%, el aprovisionamiento con Terraform un 60% y mejoré consultas SQL Server un 35%.",
      currentRoleLabel: "Rol actual",
      currentRoleValue: "Lovelytics · Data & AI Solutions",
      currentRoleMeta: "Abr 2026 – Actualidad · Remoto",
      educationLabel: "Educación",
      educationValue: "Esp. en IA · UNIMINUTO",
      educationMeta: "Materias finalizadas · Grado mayo 2027",
      certificationsLabel: "Certificaciones",
      certificationsValue: "Claude Developer Certified",
      certificationsMeta: "Anthropic · Google Data Analytics · SENA",
      languagesLabel: "Idiomas",
      languagesValue: "Español · Inglés",
      languagesMeta: "Nativo · Competencia profesional",
    },
    tech: {
      titleStart: "Stack",
      titleHighlight: "Tecnológico",
      subtitle: "Explora mi universo tecnológico — arrastra para rotar, haz scroll para acercar",
      categories: {
        Languages: "Lenguajes",
        Databases: "Bases de datos",
        Frameworks: "Frameworks",
        Platforms: "Plataformas",
      },
    },
    projects: {
      titleStart: "Proyectos",
      titleHighlight: "Destacados",
      featuredEyebrow: "Solución en producción · Institucional",
      openSourceEyebrow: "Código abierto · GitHub",
      privateBadge: "Código privado",
      liveBadge: "En vivo",
      visitSite: "Visitar sitio en vivo",
      visitSiteAria: (name) => `Visitar el sitio en producción de ${name}`,
      privateNote:
        "El código fuente es privado por ser una solución institucional. Puedes explorar la plataforma en producción directamente.",
      viewCode: "Ver código",
      openRepoAria: (name) => `Abrir el repositorio ${name} en GitHub`,
      viewCodeAria: (name) => `Ver código fuente de ${name} en GitHub`,
      featured: {
        institution: "Centro Cultural Colombo Americano",
        title: "Colombo 250 — The Secret of 250 Years",
        description:
          "Plataforma web cultural y Escape Room gamificado que celebra los 250 años de historia estadounidense (1776–2026). Desarrollada como solución institucional en producción para estudiantes, docentes y público general.",
        tags: ["Solución Institucional", "Gamificación", "EdTech", "Plataforma Web"],
      },
      items: {
        Remota_Jenkins: {
          description:
            "Pipeline de automatización CI/CD con Jenkins para despliegues remotos y flujos de integración continua en aplicaciones Java.",
          tags: ["CI/CD", "Automatización", "DevOps"],
        },
        "help-desk": {
          description:
            "Sistema de gestión de mesa de ayuda TI para registrar, hacer seguimiento y resolver tickets de soporte en departamentos de tecnología.",
          tags: ["Soporte TI", "Tickets", "Gestión"],
        },
        Vouchers: {
          description:
            "Sistema de gestión de cupones para crear, distribuir y redimir vales promocionales en plataformas de comercio electrónico.",
          tags: ["E-commerce", "Promociones", "Next.js"],
        },
      },
    },
    contact: {
      titleStart: "¿Hablamos",
      description:
        "Disponible para oportunidades y colaboraciones en desarrollo de aplicaciones, Full-Stack AI, Datos y Cloud/DevOps. Escríbeme directamente o descarga mi hoja de vida completa.",
      linkedin: "Conectar en LinkedIn",
      github: "Ver GitHub",
      downloadCv: "Descargar CV (PDF)",
      emailAria: "Enviar un correo a stivenmazo050@gmail.com",
      footer: (year) => `© ${year} Stiven Mazo · Guarne / Medellín, Colombia`,
    },
    notFound: {
      message: "¡Ups! Página no encontrada",
      backHome: "Volver al inicio",
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "es" || stored === "en") return stored;
  } catch {
    // Ignore storage access errors
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "es" : "en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
};
