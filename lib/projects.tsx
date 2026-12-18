import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n";
import { ArgentaDiagram, AsistenteDiagram, HomelabDiagram, MamsDiagram } from "@/components/ProjectDiagrams";

// The "Selected work" cards, as data. components/Projects.tsx renders every
// entry with the same template, so adding a project is adding an entry here:
// no markup to copy, and the card numbers (01, 02…) come from the order of
// this list, never typed by hand.
//
// House rule 9 applies to every figure below: each one names its source in
// the entry's comment. A recycled or unsourced number costs more than no
// number at all.

/** One string per language. May carry inline markup (<b>, &nbsp;): see T. */
export type Tri = Record<Locale, string>;

/** Tag families, as coloured by .tag--* in globals.css. "ai-use" is the dashed
 *  tag: a tool used with AI (the Stack legend decodes it). */
export type TagKind = "core" | "db" | "infra" | "ai" | "ai-use";

/** A file in public/video/: `${slug}-${locale}.mp4` plus a `.webp` poster. */
export type ProjectVideo = { slug: string; label: Tri };
/** An architecture sketch from components/ProjectDiagrams.tsx. */
export type ProjectDiagram = ComponentType<{ locale?: Locale }>;

export type Project = {
  /** Stable key; also the anchor (#project-<id>). */
  id: string;
  /** Full-width card. Videos need the width: keep wide cards in pairs or
   *  first, so the two-column grid below them never leaves a hole. */
  wide?: boolean;
  years: Tri;
  /** Plain string for proper names that don't translate. */
  title: string | Tri;
  kicker: Tri;
  desc: Tri;
  metrics: Tri[];
  /** Wide cards carry a video, with the sketch under it; regular cards, the
   *  sketch alone. Every card has a sketch. */
  video?: ProjectVideo;
  diagram: ProjectDiagram;
  tags: { label: string; kind?: TagKind }[];
  links?: { href: string; label: Tri }[];
};

export const PROJECTS: Project[] = [
  // Operations assistant — first and full width: the only project running for
  // a real business, and it opens the section right after the "AI
  // accelerates. Evidence decides." band with the same thesis in practice. No
  // sector, no company name: the business stays unrecognisable here, as it
  // does in the video. What leaves the network (checked in its repo, 18 Dec
  // 2026): the mailbox and its embeddings stay local; each model call carries
  // the question and the retrieved fragments, to Claude or OpenAI (picked per
  // task, with fallback). Figures: tests = `pytest --collect-only` (8,144, 11 Oct
  // 2026); emails = the processed history (13,047). Both are on screen in the
  // video too, so they are said once here and nowhere else.
  {
    id: "asistente",
    wide: true,
    years: { es: "2026 — Presente", en: "2026 — Present", fr: "2026 — Aujourd'hui" },
    title: {
      es: "Asistente operativo con IA",
      en: "AI-powered operations assistant",
      fr: "Assistant opérationnel IA",
    },
    kicker: {
      es: "En producción para una PYME real",
      en: "In production for a real SME",
      fr: "En production pour une vraie PME",
    },
    desc: {
      es: "Aplicación de negocio construida sobre APIs de LLM: lee el correo y las notas de voz, prepara cada respuesta con los datos de la propia empresa y no envía nada sin confirmación humana. La búsqueda es local (RAG autohospedado): el buzón no sale de su red y al modelo solo le llega lo que necesita para cada respuesta.",
      en: "A business application built on LLM APIs: it reads email and voice notes, drafts every reply from the company's own data and sends nothing without human sign-off. Search runs locally (self-hosted RAG): the mailbox never leaves its network, and the model only gets what each reply needs.",
      fr: "Application métier construite sur des API de LLM : elle lit les e-mails et les notes vocales, prépare chaque réponse à partir des données de l'entreprise et n'envoie rien sans validation humaine. La recherche est locale (RAG auto-hébergé) : la boîte mail ne quitte pas son réseau et le modèle ne reçoit que ce dont chaque réponse a besoin.",
    },
    metrics: [
      { es: "<b>8.000+</b> tests automáticos", en: "<b>8,000+</b> automated tests", fr: "<b>8&nbsp;000+</b> tests automatisés" },
      { es: "<b>13.000+</b> correos en memoria", en: "<b>13,000+</b> emails in memory", fr: "<b>13&nbsp;000+</b> e-mails en mémoire" },
      { es: "<b>Aprobación humana</b> obligatoria", en: "<b>Human sign-off</b> required", fr: "<b>Validation humaine</b> requise" },
    ],
    // A HyperFrames composition kept outside this repo; the business and
    // people in it are stand-ins.
    video: {
      slug: "asistente-operativo",
      label: {
        es: "Vídeo de 1 minuto: cómo trabaja el asistente operativo",
        en: "1-minute video: how the operations assistant works",
        fr: "Vidéo d'une minute : le fonctionnement de l'assistant opérationnel",
      },
    },
    diagram: AsistenteDiagram,
    tags: [
      { label: "Python · FastAPI", kind: "ai-use" },
      { label: "PostgreSQL", kind: "db" },
      { label: "pgvector", kind: "db" },
      { label: "React", kind: "ai-use" },
      { label: "Claude · OpenAI", kind: "ai" },
    ],
  },

  // Argenta — second and also full width, so the grid reads wide, wide, half,
  // half. Household finances in daily use by two people. No names, server or
  // production screenshots anywhere: the video and the demo show a made-up
  // household, and — as with the assistant — the page doesn't say so (it reads
  // as an excuse for a system that is real). The demo is the Argenta frontend
  // built with a mock API adapter (no backend behind it), served by its own
  // Worker on the subdomain.
  // Figures: tests = backend `mvn -B -ntp test` (7,422) + frontend vitest
  // (5,352), both green on 17 Dec 2026 (Argenta's scripts/puerta-verde.sh
  // logs) = 12,774. The 494 E2E tests are left out: last count is 25 Nov.
  {
    id: "argenta",
    wide: true,
    // Year: the repo's first commit, 26 Mar 2026.
    years: { es: "2026 — Presente", en: "2026 — Present", fr: "2026 — Aujourd'hui" },
    title: "Argenta",
    kicker: {
      es: "Finanzas del hogar, en uso diario",
      en: "Household finances, in daily use",
      fr: "Finances du foyer, en usage quotidien",
    },
    desc: {
      es: "Aplicación de finanzas personales en producción para dos personas: cuentas, gastos compartidos con reparto y una cartera de fondos medida con rigor (FIFO, TWR, XIRR), con radiografía de lo que hay dentro de cada fondo y un simulador con backtest y Montecarlo. Un asistente de Telegram convierte mensajes y notas de voz en operaciones.",
      en: "A personal finance app in production for two people: accounts, shared expenses with splitting, and a fund portfolio measured properly (FIFO, TWR, XIRR), with an X-ray of what each fund holds and a simulator with backtesting and Monte Carlo. A Telegram assistant turns messages and voice notes into transactions.",
      fr: "Application de finances personnelles en production pour deux personnes : comptes, dépenses partagées avec répartition et un portefeuille de fonds mesuré avec rigueur (FIFO, TWR, XIRR), avec une radiographie du contenu de chaque fonds et un simulateur avec backtest et Monte-Carlo. Un assistant Telegram transforme messages et notes vocales en opérations.",
    },
    metrics: [
      { es: "<b>12.000+</b> tests automáticos", en: "<b>12,000+</b> automated tests", fr: "<b>12&nbsp;000+</b> tests automatisés" },
      { es: "<b>LLM</b> con respaldo entre proveedores", en: "<b>LLM</b> with provider fallback", fr: "<b>LLM</b> avec bascule entre fournisseurs" },
    ],
    // The concept cut, recorded from the demo build; its sources live with
    // the Argenta repo.
    video: {
      slug: "argenta",
      label: {
        es: "Vídeo de 1 minuto: un recorrido por Argenta",
        en: "1-minute video: a tour of Argenta",
        fr: "Vidéo d'une minute : une visite d'Argenta",
      },
    },
    diagram: ArgentaDiagram,
    tags: [
      { label: "Spring Boot" },
      { label: "PostgreSQL", kind: "db" },
      { label: "Liquibase", kind: "db" },
      { label: "React · Vite", kind: "ai-use" },
      { label: "Python", kind: "ai-use" },
      { label: "LLM", kind: "ai" },
    ],
    links: [
      {
        href: "https://argenta.guillermoalbert.dev",
        label: { es: "Probar la demo", en: "Try the demo", fr: "Essayer la démo" },
      },
    ],
  },

  // MAMS. No Inetum numbers here — a recycled number costs more than no number
  // to the one reader who has the CV and this page open at once. The
  // permissions model is the claim that is true of MAMS specifically, so it
  // moves up from the description rather than being said twice.
  {
    id: "mams",
    years: { es: "2025 — Presente", en: "2025 — Present", fr: "2025 — Aujourd'hui" },
    title: "MAMS — My Athlete Monitoring System",
    kicker: {
      es: "Plataforma de monitorización de atletas (AMS)",
      en: "Athlete monitoring platform (AMS)",
      fr: "Plateforme de suivi d'athlètes (AMS)",
    },
    desc: {
      es: "Plataforma backend-first para clubes y academias semi-profesionales: check-in diario de wellness y RPE con mapa corporal de dolor, dashboard de entrenador con alertas, e integridad del dato garantizada en la propia base de datos (CHECK, UNIQUE, columnas generadas).",
      en: "A backend-first platform for semi-pro clubs and academies: daily wellness and RPE check-ins with a body pain map, a coach dashboard with alerts, and data integrity enforced by the database itself (CHECK, UNIQUE, generated columns).",
      fr: "Plateforme backend-first pour clubs et académies semi-professionnels : check-in quotidien de wellness et RPE avec carte corporelle de douleur, tableau de bord entraîneur avec alertes, et intégrité des données garantie par la base elle-même (CHECK, UNIQUE, colonnes générées).",
    },
    metrics: [
      { es: "<b>Permisos</b> multinivel", en: "<b>Multi-level</b> permissions", fr: "<b>Permissions</b> multi-niveaux" },
      { es: "<b>21</b> endpoints REST", en: "<b>21</b> REST endpoints", fr: "<b>21</b> endpoints REST" },
    ],
    diagram: MamsDiagram,
    tags: [
      { label: "Spring Boot" },
      { label: "Java 21" },
      { label: "Spring Security" },
      { label: "JWT" },
      { label: "PostgreSQL", kind: "db" },
      { label: "Liquibase", kind: "db" },
      { label: "React", kind: "ai-use" },
    ],
    links: [
      {
        href: "https://github.com/GuillermoAlbert/mams-architecture",
        label: { es: "Arquitectura", en: "Architecture", fr: "Architecture" },
      },
    ],
  },

  // Proxmox Home Server
  {
    id: "homelab",
    years: { es: "2024 — Presente", en: "2024 — Present", fr: "2024 — Aujourd'hui" },
    title: "Proxmox Home Server + Tailscale",
    kicker: {
      es: "Infraestructura autoalojada",
      en: "Self-hosted infrastructure",
      fr: "Infrastructure auto-hébergée",
    },
    desc: {
      es: "Infraestructura propia corriendo en producción: 15 contenedores LXC, pipelines ETL en Python (Catapult → PostgreSQL + Power BI), un panel de monitorización propio, un pipeline asistido por LLM que clasifica facturas y extrae sus datos, y gestión real de incidentes con backups cifrados externos.",
      en: "My own infrastructure running in production: 15 LXC containers, Python ETL pipelines (Catapult → PostgreSQL + Power BI), a self-built monitoring dashboard, an LLM-assisted pipeline that classifies invoices and extracts their data, and hands-on incident management with encrypted off-site backups.",
      fr: "Mon infrastructure en production : 15 conteneurs LXC, pipelines ETL en Python (Catapult → PostgreSQL + Power BI), un tableau de bord de supervision maison, un pipeline assisté par LLM qui classe les factures et en extrait les données, et une gestion d'incidents réels avec sauvegardes chiffrées externes.",
    },
    metrics: [
      { es: "<b>15</b> contenedores LXC", en: "<b>15</b> LXC containers", fr: "<b>15</b> conteneurs LXC" },
      { es: "<b>115</b> tests pytest", en: "<b>115</b>-test pytest suite", fr: "<b>115</b> tests pytest" },
    ],
    diagram: HomelabDiagram,
    tags: [
      { label: "Proxmox VE", kind: "infra" },
      { label: "Docker", kind: "infra" },
      { label: "LXC", kind: "infra" },
      { label: "Tailscale", kind: "infra" },
      { label: "PostgreSQL", kind: "db" },
      { label: "Python · ETL", kind: "ai-use" },
      { label: "LLM", kind: "ai-use" },
    ],
    links: [
      {
        href: "https://github.com/GuillermoAlbert/homelab",
        label: { es: "Documentación", en: "Documentation", fr: "Documentation" },
      },
    ],
  },
];
