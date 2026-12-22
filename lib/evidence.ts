import type { Locale } from "@/lib/i18n";

// Where each Stack item has actually been used. Pressing a tag in §03 draws
// these as a trace (components/Stack.tsx, Interactions.tsx): the claim links to
// its proof instead of asking to be believed.
//
// House rule 9 applies: every entry comes from the CV, from a project's own card
// or from this repo (checked 22 Dec 2026). A tag with nothing to point at stays
// a plain tag, not a button that opens an empty drawer (today
// GitLab CI, Codex and Opencode). Add the entry when there is a page to link.

type Place = { href: string; label: Record<Locale, string>; external?: boolean };
const same = (s: string) => ({ es: s, en: s, fr: s });

// In reading order: jobs first, then projects as the cards number them.
export const PLACES = {
  cgi: { href: "#xp-cgi", label: same("CGI") },
  inetum: { href: "#xp-inetum", label: same("Inetum") },
  argenta: { href: "#project-argenta", label: same("Argenta") },
  asistente: {
    href: "#project-asistente",
    label: { es: "Asistente operativo", en: "Operations assistant", fr: "Assistant opérationnel" },
  },
  mams: { href: "#project-mams", label: same("MAMS") },
  homelab: { href: "#project-homelab", label: same("Homelab") },
  web: {
    href: "https://github.com/GuillermoAlbert/portfolio",
    label: { es: "Esta web", en: "This site", fr: "Ce site" },
    external: true,
  },
  // The hero's sketch, under the name it carries there, and the About text.
  flow: { href: "#workflow", label: { es: "Flujo de trabajo", en: "Workflow", fr: "Méthode" } },
  about: { href: "#about", label: { es: "Sobre mí", en: "About", fr: "À propos" } },
} satisfies Record<string, Place>;

export type PlaceId = keyof typeof PLACES;

type Evidence = {
  /** Place → note saying what exactly, when the tag's own name isn't it. Notes
   *  are names and figures only, so they need no translation. */
  at: Partial<Record<PlaceId, string>>;
  /** Regex for the project cards' tags to light. Defaults to the tag's name. */
  match?: string;
};

/** Keyed by the tag's Spanish label in Stack.tsx. */
export const EVIDENCE: Record<string, Evidence> = {
  // The note says which Java where it wasn't 21.
  "Java 21": { at: { cgi: "Java", inetum: "Java 8", argenta: "", mams: "" } },
  TypeScript: { at: { cgi: "Angular", inetum: "Angular", web: "" } },
  Python: { at: { argenta: "", asistente: "FastAPI", homelab: "ETL" } },
  SQL: { at: { inetum: "PL/SQL", mams: "CHECK · UNIQUE" }, match: "^SQL$" },
  "Spring Boot": { at: { inetum: "Spring", argenta: "", mams: "" } },
  "Spring Security": { at: { mams: "" } },
  "JPA / Hibernate": { at: { inetum: "JPA" } },
  REST: { at: { cgi: "", inetum: "", mams: "21 endpoints" } },
  JWT: { at: { argenta: "", mams: "" } },
  Angular: { at: { cgi: "", inetum: "" } },
  React: { at: { argenta: "PWA", asistente: "", mams: "", web: "Next.js" } },
  "HTML / CSS": { at: { web: "" } },
  PostgreSQL: { at: { argenta: "", asistente: "pgvector", mams: "", homelab: "" }, match: "PostgreSQL|pgvector" },
  Liquibase: { at: { inetum: "", argenta: "", mams: "" } },
  ETL: { at: { homelab: "Catapult" } },
  "Power BI": { at: { homelab: "" } },
  Docker: { at: { homelab: "" } },
  "Proxmox / LXC": { at: { homelab: "15 LXC" }, match: "Proxmox|LXC" },
  Tailscale: { at: { homelab: "VPN" } },
  Linux: { at: { homelab: "Debian · Ubuntu" } },
  "Cloudflare Workers": { at: { argenta: "demo", web: "" } },
  "Testing (pytest · JUnit)": { at: { inetum: "JUnit", argenta: "vitest", asistente: "pytest", homelab: "pytest" } },
  "Diseño de APIs": { at: { inetum: "REST", mams: "21 endpoints" } },
  "Modelado de datos": { at: { inetum: "JPA", mams: "CHECK · UNIQUE" } },
  Git: { at: { cgi: "GitLab", web: "GitHub" } },
  "Claude Code (skills · hooks)": { at: { argenta: "", asistente: "", flow: "" }, match: "^Claude Code" },
  "T3 Code": { at: { flow: "" } },
  Antigravity: { at: { flow: "" } },
  "Claude API": { at: { argenta: "", asistente: "" }, match: "Claude" },
  MCP: { at: { about: "" } },
  "AI Agents": { at: { flow: "" } },
};
