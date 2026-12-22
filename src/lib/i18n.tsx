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
    greeting: string;
    summary: string;
    rolesMeta: string;
    location: string;
    undergrad: string;
    specialization: string;
    specializationUniversity: string;
    specializationBadge: string;
    openAvatarAria: string;
    expandAvatarAria: string;
    minimizeAvatarAria: string;
    closeAvatarAria: string;
  };
  about: {
    titleStart: string;
    titleHighlight: string;
    bio: string;
    profileLabel: string;
    profileValue: string;
    educationLabel: string;
    educationValue: string;
    languagesLabel: string;
    languagesValue: string;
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
    viewCode: string;
    openRepoAria: (name: string) => string;
    viewCodeAria: (name: string) => string;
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
      about: "About me",
      techStack: "Tech Stack",
      projects: "Projects",
      contact: "Contact",
      brandAria: "Stiven Mazo - Home",
      toggleMenu: "Toggle menu",
      switchLangAria: "Switch language to Spanish",
    },
    hero: {
      greeting: "Computer Engineer · Medellín",
      summary:
        "I build fullstack web applications, data pipelines, and cloud infrastructure—now specializing in Artificial Intelligence. Open to Fullstack, Data, DevOps, or AI roles.",
      rolesMeta: "Fullstack · Data · DevOps · AI",
      location: "Medellín, Colombia",
      undergrad: "Politécnico Colombiano Jaime Isaza Cadavid",
      specialization: "Specialization in Artificial Intelligence",
      specializationUniversity: "UNIMINUTO",
      specializationBadge: "Class of 2027",
      openAvatarAria: "Open profile photo in enlarged view",
      expandAvatarAria: "Expand image",
      minimizeAvatarAria: "Minimize image",
      closeAvatarAria: "Close enlarged view",
    },
    about: {
      titleStart: "About",
      titleHighlight: "Me",
      bio: "I'm Stiven Mazo, a Computer Engineer based in Medellín, Colombia. My background combines formal training in software development, an engineering degree, and practical certifications through Udemy, SENA, and Coursera. In 2027 I'll complete my Specialization in Artificial Intelligence at UNIMINUTO. I value clear communication, ownership, and steady technical growth—and I work comfortably in both Spanish and English.",
      profileLabel: "Profile",
      profileValue: "Fullstack · Data · DevOps · AI",
      educationLabel: "Education",
      educationValue: "Computer Eng. · AI Specialization (UNIMINUTO, 2027)",
      languagesLabel: "Languages",
      languagesValue: "Español · English",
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
      viewCode: "View Code",
      openRepoAria: (name) => `Open ${name} repository on GitHub`,
      viewCodeAria: (name) => `View source code for ${name} on GitHub`,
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
        "I'm open to new opportunities, collaborations, and exciting projects. Let's connect through my professional networks.",
      linkedin: "Connect on LinkedIn",
      github: "View GitHub",
      footer: (year) => `© ${year} Stiven Mazo · Made with passion from Medellín 🇨🇴`,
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
      greeting: "Ingeniero Informático · Medellín",
      summary:
        "Construyo aplicaciones web fullstack, pipelines de datos e infraestructura en la nube, y actualmente me especializo en Inteligencia Artificial. Disponible para roles en Fullstack, Datos, DevOps o IA.",
      rolesMeta: "Fullstack · Datos · DevOps · IA",
      location: "Medellín, Colombia",
      undergrad: "Politécnico Colombiano Jaime Isaza Cadavid",
      specialization: "Especialización en Inteligencia Artificial",
      specializationUniversity: "UNIMINUTO",
      specializationBadge: "Grado 2027",
      openAvatarAria: "Abrir imagen en vista ampliada",
      expandAvatarAria: "Expandir imagen",
      minimizeAvatarAria: "Minimizar imagen",
      closeAvatarAria: "Cerrar vista ampliada",
    },
    about: {
      titleStart: "Sobre",
      titleHighlight: "Mí",
      bio: "Soy Stiven Mazo, ingeniero informático radicado en Medellín, Colombia. Mi formación combina estudios formales en desarrollo de software, el pregrado en Ingeniería Informática y certificaciones prácticas en Udemy, SENA y Coursera. En 2027 me graduaré de la Especialización en Inteligencia Artificial en UNIMINUTO. Me enfoco en escribir código mantenible, asumir responsabilidad real en cada proyecto y trabajar con comodidad tanto en español como en inglés.",
      profileLabel: "Perfil",
      profileValue: "Fullstack · Datos · DevOps · IA",
      educationLabel: "Educación",
      educationValue: "Ing. Informática · Esp. en IA (UNIMINUTO, 2027)",
      languagesLabel: "Idiomas",
      languagesValue: "Español · Inglés",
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
      viewCode: "Ver código",
      openRepoAria: (name) => `Abrir el repositorio ${name} en GitHub`,
      viewCodeAria: (name) => `Ver código fuente de ${name} en GitHub`,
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
        "Estoy abierto a nuevas oportunidades, colaboraciones y proyectos retadores. Conectemos a través de mis redes profesionales.",
      linkedin: "Conectar en LinkedIn",
      github: "Ver GitHub",
      footer: (year) => `© ${year} Stiven Mazo · Hecho con pasión desde Medellín 🇨🇴`,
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
