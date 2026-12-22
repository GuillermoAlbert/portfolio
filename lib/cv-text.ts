import { contactEmail, cvFile, LOCALE_PATHS, type Locale } from "@/lib/i18n";
import { PROJECTS, type Tri } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";
import { GROUPS, tagText } from "@/components/Stack";

// The résumé as plain text, for `curl -L guillermoalbert.dev/cv`. Written to
// out/cv.txt (and en/, fr/) at build time; public/_redirects serves it at /cv.
// -L because the domain answers http with a redirect, which curl won't follow
// on its own.
//
// No colour codes: it has to read the same in a terminal, through `| less`, in
// a browser and in a Windows console. Projects and stack come from the page's
// own data. The headings below repeat Experience.tsx: change one, change both.
// The phone number is on the PDF and the page, and stays out of here.

const WIDTH = 78;
const COL = 25;
const INDENT = "  ";

const t = (es: string, en: string, fr: string): Tri => ({ es, en, fr });

const JOBS: { when: Tri; what: Tri; meta: Tri; tech?: string }[] = [
  {
    when: t("sept. 2026 — Presente", "Sep 2026 — Present", "sept. 2026 — Aujourd'hui"),
    what: t("Full Stack Developer · CGI", "Full Stack Developer · CGI", "Full Stack Developer · CGI"),
    meta: t("Sector bancario · Francia", "Banking sector · France", "Secteur bancaire · France"),
    tech: "Java / REST · AngularJS / Angular · Maven",
  },
  {
    when: t("mar. 2024 — sept. 2026", "Mar 2024 — Sep 2026", "mars 2024 — sept. 2026"),
    what: t("Full Stack Developer · Inetum", "Full Stack Developer · Inetum", "Full Stack Developer · Inetum"),
    meta: t("FranceAgriMer · sector público", "FranceAgriMer · public sector", "FranceAgriMer · secteur public"),
    tech: "Angular / Spring / JPA · JSF / Java 8 / Oracle",
  },
  {
    when: t("sept. 2023 — sept. 2024", "Sep 2023 — Sep 2024", "sept. 2023 — sept. 2024"),
    what: t(
      "Profesor de Ciencias · Liceo Francés de Alicante",
      "Science Teacher · Lycée Français d'Alicante",
      "Professeur de Sciences · Lycée Français d'Alicante",
    ),
    meta: t("Bachillerato, bilingüe francés/español", "Upper secondary, bilingual French/Spanish", "Lycée, bilingue français/espagnol"),
  },
  {
    when: t("2022 — 2024", "2022 — 2024", "2022 — 2024"),
    what: t(
      "Desarrollo de Aplicaciones Web (DAW) · IES Mare Nostrum",
      "Web App Development (DAW) · IES Mare Nostrum",
      "Développement d'applications web (DAW) · IES Mare Nostrum",
    ),
    meta: t("FP Superior, desarrollo de software", "Higher diploma, software development", "Diplôme supérieur, développement logiciel"),
  },
  {
    when: t("2016 — 2022", "2016 — 2022", "2016 — 2022"),
    what: t(
      "Investigación y Biología · UA · CSIC · Luomus (Helsinki)",
      "Research & Biology · UA · CSIC · Luomus (Helsinki)",
      "Recherche & Biologie · UA · CSIC · Luomus (Helsinki)",
    ),
    meta: t("Grado + 2 másteres, 3 publicaciones", "BSc + 2 MScs, 3 publications", "Licence + 2 masters, 3 publications"),
  },
];

const HEAD = {
  place: t("Daroca, Zaragoza · Híbrido / Remoto", "Daroca, Zaragoza · Hybrid / Remote", "Daroca, Saragosse · Hybride / Télétravail"),
  jobs: t("EXPERIENCIA", "EXPERIENCE", "EXPÉRIENCE"),
  work: t("PROYECTOS", "PROJECTS", "PROJETS"),
  langs: t("IDIOMAS", "LANGUAGES", "LANGUES"),
  contact: t("CONTACTO", "CONTACT", "CONTACT"),
  langsValue: t("Español nativo · Francés bilingüe · Inglés C1", "Native Spanish · Bilingual French · C1 English", "Espagnol natif · Français bilingue · Anglais C1"),
  withAi: t("* lo uso con IA; el resto lo escribo a mano", "* I use it with AI; the rest I write by hand", "* je l'utilise avec l'IA ; le reste, je l'écris à la main"),
  mail: t("Correo", "Email", "E-mail"),
};

const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");

/** Breaks after a "·", never inside an item: "AI Agents" stays on one line. */
function wrap(text: string, width: number): string[] {
  const lines: string[] = [];
  text.split(" · ").forEach((item, i, all) => {
    const piece = i < all.length - 1 ? `${item} ·` : item;
    const last = lines[lines.length - 1];
    if (last !== undefined && last.length + 1 + piece.length <= width) lines[lines.length - 1] = `${last} ${piece}`;
    else lines.push(piece);
  });
  return lines;
}

/** Without the scheme the longest address fits in 80 columns. */
const bare = (url: string) => url.replace(/^https:\/\//, "");

/** Left column once, right column wrapped under itself. */
const row = (left: string, ...right: string[]) =>
  right
    .flatMap((r) => wrap(r, WIDTH - INDENT.length - COL))
    .map((line, i) => INDENT + (i === 0 ? left : "").padEnd(COL) + line);

const rule = (title: string) => ["", `${INDENT}── ${title} ${"─".repeat(WIDTH - INDENT.length - title.length - 4)}`, ""];

export function cvText(locale: Locale): string {
  const L = (v: string | Tri) => (typeof v === "string" ? v : v[locale]);
  const home = bare(SITE_URL) + (LOCALE_PATHS[locale] === "/" ? "" : LOCALE_PATHS[locale]);
  const spaced = (rows: string[][]) => rows.flatMap((r, i) => (i ? ["", ...r] : r));

  return [
    "",
    `${INDENT}Guillermo Albert García`,
    `${INDENT}Backend-first Full Stack Developer · Java / Spring / Angular`,
    `${INDENT}${L(HEAD.place)}`,
    ...rule(L(HEAD.jobs)),
    ...spaced(JOBS.map((j) => row(L(j.when), L(j.what), L(j.meta), ...(j.tech ? [j.tech] : [])))),
    ...rule(L(HEAD.work)),
    ...spaced(
      PROJECTS.map((p) =>
        row(L(p.years), L(p.title), L(p.kicker), p.metrics.map((m) => plain(L(m))).join(" · "), ...(p.links ?? []).map((l) => bare(l.href))),
      ),
    ),
    ...rule("STACK"),
    ...GROUPS.flatMap((g) => row(g[locale], g.items.map((i) => tagText(i.label, locale) + (i.cls === "tag--mut" ? "*" : "")).join(" · "))),
    "",
    `${INDENT}${L(HEAD.withAi)}`,
    ...rule(L(HEAD.langs)),
    `${INDENT}${L(HEAD.langsValue)}`,
    ...rule(L(HEAD.contact)),
    ...row(L(HEAD.mail), contactEmail(locale)),
    ...row("LinkedIn", "linkedin.com/in/guillermo-albert-garcia"),
    ...row("GitHub", "github.com/GuillermoAlbert"),
    ...row("Web", home),
    ...row("PDF", `${bare(SITE_URL)}/cv/${cvFile(locale)}`),
    "",
    "",
  ].join("\n");
}

export const cvResponse = (locale: Locale) =>
  new Response(cvText(locale), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
