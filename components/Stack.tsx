import { T, type Locale } from "@/lib/i18n";
import { Mark, type MarkName } from "@/components/ToolMark";
import { EVIDENCE, PLACES } from "@/lib/evidence";

// Stack / Skills. Grouped so recruiters (and ATS keyword search) can scan it fast.
// Every item here already appears elsewhere on the site — extend the arrays as needed.

type TagLabel = string | Record<Locale, string>;
type Tag = { label: TagLabel; cls?: string; mark?: MarkName };
type Group = { es: string; en: string; fr: string; items: Tag[]; feature?: boolean };

export const tagText = (label: TagLabel, locale: Locale) =>
  typeof label === "string" ? label : label[locale];

const tagKey = (label: TagLabel) =>
  typeof label === "string" ? label : label.es;

// Also the stack section of the plain-text résumé (lib/cv-text.ts).
export const GROUPS: Group[] = [
  {
    es: "LENGUAJES", en: "LANGUAGES", fr: "LANGAGES",
    items: [{ label: "Java 21" }, { label: "TypeScript" }, { label: "Python", cls: "tag--mut" }, { label: "SQL" }],
  },
  {
    es: "BACKEND", en: "BACKEND", fr: "BACKEND",
    items: [{ label: "Spring Boot" }, { label: "Spring Security" }, { label: "JPA / Hibernate" }, { label: "REST" }, { label: "JWT" }],
  },
  {
    es: "FRONTEND", en: "FRONTEND", fr: "FRONTEND",
    items: [{ label: "Angular", cls: "tag--fe" }, { label: "React", cls: "tag--mut" }, { label: "HTML / CSS", cls: "tag--fe" }],
  },
  {
    es: "DATOS", en: "DATA", fr: "DONNÉES",
    items: [{ label: "PostgreSQL", cls: "tag--db" }, { label: "Liquibase", cls: "tag--db" }, { label: "ETL", cls: "tag--mut" }, { label: "Power BI" }],
  },
  {
    es: "INFRA / DEVOPS", en: "INFRA / DEVOPS", fr: "INFRA / DEVOPS",
    items: [{ label: "Docker", cls: "tag--infra" }, { label: "Proxmox / LXC", cls: "tag--infra" }, { label: "Tailscale", cls: "tag--infra" }, { label: "Linux", cls: "tag--infra" }, { label: "Cloudflare Workers", cls: "tag--infra" }, { label: "GitLab CI", cls: "tag--infra" }],
  },
  {
    es: "PRÁCTICAS", en: "PRACTICES", fr: "PRATIQUES",
    items: [
      { label: "Testing (pytest · JUnit)" },
      { label: { es: "Diseño de APIs", en: "API Design", fr: "Conception d'API" } },
      { label: { es: "Modelado de datos", en: "Data modelling", fr: "Modélisation de données" } },
      { label: "Git" },
    ],
  },
  {
    es: "IA / AGENTES", en: "AI / AGENTS", fr: "IA / AGENTS",
    // Products first, each with its mark; then the concepts, which have none.
    items: [
      { label: "Claude Code (skills · hooks)", cls: "tag--ai", mark: "claudecode" },
      { label: "Codex", cls: "tag--ai", mark: "codex" },
      { label: "Opencode", cls: "tag--ai", mark: "opencode" },
      { label: "T3 Code", cls: "tag--ai", mark: "t3code" },
      { label: "Antigravity", cls: "tag--ai", mark: "antigravity" },
      { label: "Claude API", cls: "tag--ai" },
      { label: "MCP", cls: "tag--ai" },
      { label: "AI Agents", cls: "tag--ai" },
    ],
    feature: true,
  },
];

// A tag with evidence is a button: pressing it traces where the tool was used
// (Interactions.tsx fills the panel below and lights the same tag on the project
// cards). Without evidence it is a plain tag; without JS the button is
// inert and the panel stays out (see .evidence).
function StackTag({ tag, locale }: { tag: Tag; locale: Locale }) {
  const ev = EVIDENCE[tagKey(tag.label)];
  const cls = `tag${tag.cls ? ` ${tag.cls}` : ""}`;
  const body = (
    <>
      {tag.mark && <Mark name={tag.mark} />}
      {tagText(tag.label, locale)}
    </>
  );
  if (!ev) return <span className={cls} role="listitem">{body}</span>;
  return (
    <span role="listitem">
      <button
        type="button"
        className={`${cls} tag--ev`}
        aria-pressed="false"
        data-ev={Object.entries(ev.at).map(([place, note]) => `${place}=${note}`).join(";")}
        data-ev-match={ev.match}
      >
        {body}
      </button>
    </span>
  );
}

// The trace, drawn in the sketches' language: name, dashed wire, boxes. All the
// places ship once in the HTML and the script shows the ones that apply, so a
// tag costs an attribute and not a list. The hint keeps the row's height, so
// the first press moves nothing.
function EvidencePanel({ locale }: { locale: Locale }) {
  return (
    <div className="evidence mono" data-evidence aria-live="polite">
      <T
        locale={locale}
        as="p"
        className="evidence__hint"
        es="// pulsa una tecnología para ver dónde la he usado"
        en="// press a tool to see where I've used it"
        fr="// cliquez sur un outil pour voir où je l'ai utilisé"
      />
      <div className="evidence__trace">
        <span className="evidence__k" data-evidence-name />
        <span className="evidence__wire" aria-hidden="true" />
        <ul className="evidence__places">
          {Object.entries(PLACES).map(([id, p]) => (
            <li key={id} data-place={id} hidden>
              <a href={p.href} {...("external" in p ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {p.label[locale]} <span className="evidence__note" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Stack({ locale = "es" }: { locale?: Locale }) {
  return (
    <section className="section section--sand" id="stack">
      <div className="container">
        <div className="section-head reveal">
          <span className="sec-index">§ 03</span>
          <h2 className="sec-title">Stack</h2>
          <T
            locale={locale}
            className="sec-note mono"
            es="// herramientas que uso"
            en="// tools I reach for"
            fr="// mes outils"
          />
        </div>

        <div className="stack reveal" data-d="1" data-stagger>
          {/* Map key for the dashed tags. They mark tools shipped with AI
              rather than written by hand — a deliberate honesty signal that,
              undecoded, was reading as "disabled / broken". It keys the two
              *tags*, not the dashed stroke in general: the conf. chip, the
              pivot chip, the email underline and the diagram borders are all
              dashed and mean something else entirely. States the two cases
              and stops: justifying the boundary would turn it into an excuse,
              and the reader draws the stronger conclusion unaided.

              It is FIRST in the DOM and pushed last by `order` on wide
              screens. Below 620px the grid is a single column, so as the last
              child the key landed roughly six screens below the `Python` tag
              it decodes — the reader met the dashed border with no way to read
              it. First in source also means it takes stagger index 0 instead
              of 6, so on a phone it does not fade in after the rows it is
              supposed to introduce. */}
          <div className="stack__legend">
            <span className="stack__legend-item">
              <span className="key" aria-hidden="true" />
              <T
                locale={locale}
                es="etiqueta sólida · lo escribo a mano"
                en="solid tag · I write it by hand"
                fr="étiquette pleine · je l'écris à la main"
              />
            </span>
            <span className="stack__legend-item">
              <span className="key key--dashed" aria-hidden="true" />
              <T
                locale={locale}
                es="etiqueta punteada · lo uso con IA"
                en="dashed tag · I use it with AI"
                fr="étiquette pointillée · je l'utilise avec l'IA"
              />
            </span>
          </div>

          {GROUPS.filter((g) => !g.feature).map((g) => (
            <div className="stack__group" key={g.es}>
              <T locale={locale} className="stack__k" es={g.es} en={g.en} fr={g.fr} />
              <div
                className="stack__tags"
                role="list"
                aria-label={g[locale]}
              >
                {g.items.map((t) => <StackTag key={tagKey(t.label)} tag={t} locale={locale} />)}
              </div>
            </div>
          ))}
        </div>

        {GROUPS.filter((g) => g.feature).map((g) => (
          <div className="stack-feature reveal" data-d="2" key={g.es}>
            <T locale={locale} className="stack__k" es={g.es} en={g.en} fr={g.fr} />
            <div
              className="stack__tags"
              role="list"
              aria-label={g[locale]}
            >
              {g.items.map((t) => <StackTag key={tagKey(t.label)} tag={t} locale={locale} />)}
            </div>
          </div>
        ))}

        <EvidencePanel locale={locale} />
      </div>
    </section>
  );
}
