import { SITE_LINKS } from "@/shared/lib/constants";

export const featuredProject = {
  id: "colombo-250",
  url: SITE_LINKS.freedom250,
  domain: "freedom250.colombo.edu.co",
  year: "2026",
} as const;

export const openSourceProjects = [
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

export const languageColors: Record<string, string> = {
  Java: "#E59A24",
  JavaScript: "#EAB308",
  Python: "#6EA8D6",
  Laravel: "#D95D4E",
  "Next.js": "#ECEAE4",
};
