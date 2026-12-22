import { T, type Locale } from "@/lib/i18n";
import { Mark } from "@/components/ToolMark";

// Architecture sketches for the project cards and hero, drawn in the site's
// borders-only language: hairline boxes on --bg over a --surface-hi frame,
// 1px stroke micro-icons, mono labels, and dashed wires. Colors resolve through
// CSS variables so light and dark themes stay sharp. The SVGs are aria-hidden —
// the card description carries the same information as text.

// On card hover (motion layer 3; on touch, once on entering view) the wires light in data order — check-in →
// API → PostgreSQL → dashboard — and the alert lamp next to `alertas` fills
// when the reading lands.
export function MamsDiagram({ locale = "es" }: { locale?: Locale }) {
  return (
    <figure className="card__diagram diag-trace" aria-hidden="true">
      <div className="card__diagram-head">
        <T
          locale={locale}
          className="card__diagram-k mono"
          es="// arquitectura"
          en="// architecture"
          fr="// architecture"
        />
        <span className="card__diagram-tag mono">REST · ACID</span>
      </div>
      {/* 260 units wide, not 360: every sketch that shares a row with another
          card is drawn for ~410px (desktop) and ~320px (phone), and at 360 its
          small text landed at 8.4px and 6.6px. The flow turns the corner
          instead of running left to right. */}
      <svg viewBox="0 0 260 129" strokeWidth="1">
        {/* row 1: external check-in → Spring Boot API */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="2" width="112" height="36" rx="2" />
          <path className="diag-icon" d="M8 17 h3 l2 -4 l3 7 l2 -3 h3" />
          <text className="diag-label" x="67" y="18">check-in</text>
          <text className="diag-sub" x="67" y="30">wellness · RPE</text>
        </g>

        <line className="diag-wire" data-trace="1" x1="114" y1="20" x2="138" y2="20" />
        <path className="diag-head" data-trace="1" d="M139 16 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="146" y="2" width="112" height="36" rx="2" />
          <path className="diag-icon" d="M156 12 l-3 3 l3 3 M161 12 l3 3 l-3 3" />
          <text className="diag-label" x="211" y="18">Spring Boot</text>
          <text className="diag-sub" x="211" y="30">JWT · 21 REST</text>
        </g>

        {/* down into the database */}
        <line className="diag-wire" data-trace="2" x1="202" y1="38" x2="202" y2="64" />
        <path className="diag-head" data-trace="2" d="M198 65 l4 6 4 -6" />

        {/* row 2: PostgreSQL → the coach's dashboard */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="146" y="72" width="112" height="36" rx="2" />
          <ellipse className="diag-icon" cx="158" cy="83" rx="4" ry="1.8" />
          <path className="diag-icon" d="M154 83 v6 c0 1 1.8 1.8 4 1.8 s4 -0.8 4 -1.8 v-6" />
          <text className="diag-label" x="211" y="88">PostgreSQL</text>
          <text className="diag-sub" x="211" y="100">CHECK · UNIQUE</text>
        </g>

        <line className="diag-wire" data-trace="3" x1="146" y1="90" x2="122" y2="90" />
        <path className="diag-head" data-trace="3" d="M121 86 l-6 4 6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="2" y="72" width="112" height="36" rx="2" />
          <path className="diag-icon diag-icon--accent" d="M10 89 v-4 M14 89 v-7 M18 89 v-5" />
          <text className="diag-label" x="67" y="88">dashboard</text>
          <T locale={locale} as="text" className="diag-sub" x="67" y="100" es="mapa de dolor" en="body pain map" fr="carte de douleur" />
        </g>

        {/* alert lamp: hollow square at rest, filled blue when the trace lands */}
        <rect className="diag-lamp" x="2.5" y="118" width="6" height="6" />
        <T locale={locale} as="text" className="diag-note diag-note--start" x="14" y="124" es="alertas" en="alerts" fr="alertes" />
      </svg>
    </figure>
  );
}

// Working-method sketch for the hero's side column: the AI-assisted loop where
// verification gates everything.
// `diag-run` is the site's one idle instrument (motion layer 4): a packet walks
// the loop, fails verification once (grey ✗), iterates back, passes (blue ✓),
// and ships to production. Wire endpoints match the CSS keyframes in globals.css.
export function MethodDiagram({ locale = "es" }: { locale?: Locale }) {
  return (
    <figure className="card__diagram diag-run" id="workflow" aria-hidden="true">
      <div className="card__diagram-head">
        <T
          locale={locale}
          className="card__diagram-k mono"
          es="// flujo de trabajo"
          en="// workflow"
          fr="// méthode"
        />
        <span className="card__diagram-tag mono">spec → verify</span>
      </div>
      {/* Drawn at 244 units for a ~316px column, so its labels land near 12px
          (at 320 they were 9). The packet and wire keyframes in globals.css
          repeat these coordinates: move one, move both. */}
      <svg viewBox="0 0 244 118" strokeWidth="1">
        {/* row 1: input → agent */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="2" width="104" height="28" rx="2" />
          <path className="diag-icon" d="M8 13 l3 3 l-3 3 M13 19 h4" />
          <T locale={locale} as="text" className="diag-label" x="60" y="19.2" es="especificación" en="written spec" fr="spécification" />
        </g>

        <line className="diag-wire" data-run="1" x1="106" y1="16" x2="130" y2="16" />
        <path className="diag-head" data-run="1" d="M131 12 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="138" y="2" width="104" height="28" rx="2" />
          <path className="diag-icon" d="M148 12 v8 M144 16 h8" />
          <T locale={locale} as="text" className="diag-label" x="196" y="19.2" es="IA agéntica" en="agentic AI" fr="IA agentique" />
        </g>

        {/* down into verification */}
        <line className="diag-wire" data-run="2" x1="160" y1="30" x2="160" y2="58" />
        <path className="diag-head" data-run="2" d="M156 59 l4 6 4 -6" />

        {/* feedback: verification kicks it back until it passes */}
        <line className="diag-wire" data-run="3" x1="220" y1="66" x2="220" y2="38" />
        <path className="diag-head" data-run="3" d="M216 37 l4 -6 4 6" />
        <T locale={locale} as="text" className="diag-note diag-note--end" x="213" y="51" es="itera" en="iterate" fr="itère" />

        {/* row 2: verification → production */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="138" y="66" width="104" height="28" rx="2" />
          <path className="diag-icon" d="M144.5 77 l3 -2 l3 2 v3 c0 2 -3 3.5 -3 3.5 s-3 -1.5 -3 -3.5 z" />
          <T locale={locale} as="text" className="diag-label" x="191" y="83.2" es="verificación" en="verification" fr="vérification" />
        </g>

        {/* verdicts: ✗ on the first trip, ✓ on the second (hidden at rest) */}
        <path className="diag-mark diag-mark--fail" d="M229.5 76.5 l7 7 M236.5 76.5 l-7 7" />
        <path className="diag-mark diag-mark--pass" d="M228.5 80.5 l3 3 l6 -7" />

        <line className="diag-wire" data-run="4" x1="138" y1="80" x2="114" y2="80" />
        <path className="diag-head" data-run="4" d="M113 76 l-6 4 6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="2" y="66" width="104" height="28" rx="2" />
          <rect className="diag-icon diag-icon--accent" x="9" y="76.5" width="7" height="7" rx="1" />
          <T locale={locale} as="text" className="diag-label" x="60" y="83.2" es="producción" en="production" fr="production" />
        </g>

        {/* the packet: a 4-unit square moved by CSS transform along the wires */}
        <rect className="diag-packet" x="-2" y="-2" width="4" height="4" />

        <T locale={locale} as="text" className="diag-note diag-note--end" x="242" y="111" es="tests · revisión · monitorización" en="tests · review · monitoring" fr="tests · revue · supervision" />
      </svg>
      {/* Which agents run that box. HTML under the drawing and not nodes in it:
          the packet's keyframes are tied to the SVG's coordinates. */}
      <div className="diag-tools mono">
        <T locale={locale} className="diag-tools__k" es="con" en="with" fr="avec" />
        <div className="diag-tools__list">
          <span><Mark name="claudecode" />Claude Code</span>
          <span><Mark name="t3code" />T3 Code</span>
          <span><Mark name="antigravity" />Antigravity</span>
        </div>
      </div>
    </figure>
  );
}

// Homelab topology: what is outside the host on top (Tailscale coming in,
// encrypted off-site backups going out), the Proxmox VE host below with its
// header strip and 15 LXC containers (4 named + 11 as compact chips).
// On card hover (motion layer 3; on touch, once on entering view) the host boots: data-boot 1 → 9 flash blue in
// reading order, then the backup wire streams out.
export function HomelabDiagram({ locale = "es" }: { locale?: Locale }) {
  return (
    <figure className="card__diagram" aria-hidden="true">
      <div className="card__diagram-head">
        <T
          locale={locale}
          className="card__diagram-k mono"
          es="// topología"
          en="// topology"
          fr="// topologie"
        />
        <span className="card__diagram-tag mono">15× LXC · VPN</span>
      </div>
      {/* 260 units wide for the same reason as MAMS: outside on top, the host
          below, instead of outside on the left. */}
      <svg viewBox="0 0 260 202" strokeWidth="1">
        {/* ---- outside the host: private entry ---- */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="2" width="112" height="36" rx="2" />
          <path className="diag-icon" d="M10 13 l3.5 -2 l3.5 2 v3.5 c0 2.5 -3.5 4 -3.5 4 s-3.5 -1.5 -3.5 -4 z" />
          <text className="diag-label" x="67" y="18">Tailscale</text>
          <text className="diag-sub" x="67" y="30">WireGuard VPN</text>
        </g>
        <line className="diag-wire" x1="58" y1="38" x2="58" y2="58" />
        <path className="diag-head" d="M54 59 l4 6 4 -6" />

        {/* ---- outside the host: encrypted off-site backups ---- */}
        <line className="diag-wire" data-boot="out" x1="202" y1="66" x2="202" y2="46" />
        <path className="diag-head" data-boot="out" d="M198 45 l4 -6 4 6" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="146" y="2" width="112" height="36" rx="2" />
          <rect className="diag-icon" x="154" y="14" width="7" height="5" rx="0.8" />
          <path className="diag-icon" d="M155.5 14 v-2 a2 2 0 0 1 4 0 v2" />
          <text className="diag-label" x="211" y="18">backups</text>
          <text className="diag-sub" x="211" y="30">off-site · enc</text>
        </g>

        {/* ---- the Proxmox host frame with header bar ---- */}
        <rect className="diag-box diag-box--frame" x="2" y="66" width="256" height="134" rx="2" />
        <rect className="diag-frame-bar" x="2.5" y="66.5" width="255" height="21" rx="1.5" />
        <line className="diag-frame-rule" x1="2" y1="87.5" x2="258" y2="87.5" />
        <use className="diag-tool" href="#mark-proxmox" x="10" y="71" width="12" height="12" />
        <text className="diag-note diag-note--start" x="28" y="80">PROXMOX VE</text>
        <text className="diag-note diag-note--end diag-accent" x="250" y="80">15× LXC</text>

        {/* row 1: ETL → PostgreSQL */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="1" x="10" y="95" width="108" height="32" rx="2" />
          <path className="diag-icon" d="M17 107 h8 M22 104 l3 3 -3 3" />
          <text className="diag-label" x="71" y="109.5">ETL · LLM</text>
          <text className="diag-sub" x="71" y="120.5">Python · Catapult</text>
        </g>
        <line className="diag-wire" x1="118" y1="111" x2="135" y2="111" />
        <path className="diag-head" d="M136 107 l5 4 -5 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="2" x="142" y="95" width="108" height="32" rx="2" />
          <ellipse className="diag-icon" cx="153" cy="104" rx="3.8" ry="1.6" />
          <path className="diag-icon" d="M149.2 104 v5.5 c0 0.9 1.7 1.6 3.8 1.6 s3.8 -0.7 3.8 -1.6 v-5.5" />
          <text className="diag-label" x="204" y="109.5">PostgreSQL</text>
          <text className="diag-sub" x="204" y="120.5">+ Power BI</text>
        </g>

        {/* row 2: Docker · Monitoring */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="3" x="10" y="134" width="108" height="32" rx="2" />
          <rect className="diag-icon" x="17" y="142.5" width="7" height="7" rx="1" />
          <text className="diag-label" x="71" y="148.5">Docker</text>
          <T locale={locale} as="text" className="diag-sub" x="71" y="159.5" es="apps · servicios" en="apps · services" fr="apps · services" />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="4" x="142" y="134" width="108" height="32" rx="2" />
          <path className="diag-icon" d="M148 147 h3 l2 -4 l2.5 6 l1.5 -2 h3" />
          <text className="diag-label" x="204" y="148.5">monitoring</text>
          <T locale={locale} as="text" className="diag-sub" x="204" y="159.5" es="alertas · logs" en="alerts · logs" fr="alertes · logs" />
        </g>

        {/* row 3: the 11 remaining LXC containers (05..15) */}
        <g className="diag-node">
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="5" x="10" y="174" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="21" y="185">05</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="6" x="36" y="174" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="47" y="185">06</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="7" x="62" y="174" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="73" y="185">07</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="8" x="88" y="174" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="99" y="185">…</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="9" x="114" y="174" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="125" y="185">15</text>
          <T locale={locale} as="text" className="diag-note diag-note--start" x="144" y="185" es="+ 11 más" en="+ 11 more" fr="+ 11 autres" />
        </g>
      </svg>
    </figure>
  );
}

// Micro-icons for the two wide sketches, drawn at an (x, y) anchor so each
// sketch's wide and narrow drawings share them.
const IconCode = ({ x, y, accent }: { x: number; y: number; accent?: boolean }) => (
  <path
    className={accent ? "diag-icon diag-icon--accent" : "diag-icon"}
    d={`M${x} ${y - 3} l-3 3 l3 3 M${x + 5} ${y - 3} l3 3 l-3 3`}
  />
);
const IconClock = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle className="diag-icon" cx={x} cy={y} r="3.6" />
    <path className="diag-icon" d={`M${x} ${y - 2} v2 h1.8`} />
  </>
);
const IconFork = ({ x, y }: { x: number; y: number }) => (
  <path className="diag-icon diag-icon--accent" d={`M${x - 4} ${y} h4 l4 -4 h3 M${x} ${y} l4 4 h3`} />
);
const IconDb = ({ x, y }: { x: number; y: number }) => (
  <>
    <ellipse className="diag-icon" cx={x} cy={y - 3} rx="3.8" ry="1.6" />
    <path className="diag-icon" d={`M${x - 3.8} ${y - 3} v5.5 c0 0.9 1.7 1.6 3.8 1.6 s3.8 -0.7 3.8 -1.6 v-5.5`} />
  </>
);

const IconCheck = ({ x, y }: { x: number; y: number }) => (
  <path className="diag-icon" d={`M${x - 4} ${y} l3 3 l6 -7`} />
);

// Operations assistant, drawn like Argenta's sketch: what comes in, what runs
// on the business's own network, and what is outside it (dashed). Inside, the
// engine asks the local memory (the mailbox and its embeddings, never sent
// anywhere) and hands every proposal to a person; outside, the models get only
// what each answer needs, and nothing is sent without that person's click.
// Blue marks where AI is involved, as in Argenta: the engine and the models.
// Facts checked against the assistant's repo on 18 Dec 2026. No names, sector
// or hosts: the business stays unrecognisable, as in the video. Figures (tests,
// emails) live in the card's metrics, not here.
const ASI = {
  inputs: { es: "ENTRADAS", en: "INPUTS", fr: "ENTRÉES" },
  own: { es: "RED PROPIA", en: "OWN NETWORK", fr: "RÉSEAU PROPRE" },
  outside: { es: "FUERA", en: "OUTSIDE", fr: "EXTÉRIEUR" },
  mail: { es: "correo", en: "email", fr: "e-mail" },
  mailSub: { es: "y agenda", en: "and calendar", fr: "et agenda" },
  voice: { es: "voz", en: "voice", fr: "voix" },
  voiceSub: { es: "notas grabadas", en: "recorded notes", fr: "notes vocales" },
  memory: { es: "memoria", en: "memory", fr: "mémoire" },
  memorySub: { es: "búsqueda local", en: "local search", fr: "recherche locale" },
  engine: { es: "motor", en: "engine", fr: "moteur" },
  engineSub: { es: "prepara cada respuesta", en: "drafts every reply", fr: "prépare chaque réponse" },
  you: { es: "tú confirmas", en: "you confirm", fr: "vous validez" },
  models: { es: "modelos IA", en: "AI models", fr: "modèles IA" },
  modelsSub: { es: "solo lo necesario", en: "only what it needs", fr: "le nécessaire" },
  send: { es: "envío", en: "sending", fr: "envoi" },
  sendSub: { es: "con tu clic", en: "on your click", fr: "sur votre clic" },
  thesis1: {
    es: "el correo y su memoria no salen de la red",
    en: "the mailbox and its memory stay in-house",
    fr: "le courrier et sa mémoire restent en interne",
  },
  thesis2: { es: "nada se envía sin tu visto bueno", en: "nothing is sent without your OK", fr: "rien ne part sans votre accord" },
};

export function AsistenteDiagram({ locale = "es" }: { locale?: Locale }) {
  const L = { locale, as: "text" as const };
  return (
    <figure className="card__diagram" aria-hidden="true">
      <div className="card__diagram-head">
        <T
          locale={locale}
          className="card__diagram-k mono"
          es="// arquitectura"
          en="// architecture"
          fr="// architecture"
        />
        <span className="card__diagram-tag mono">Python · RAG</span>
      </div>

      {/* ================= wide: three columns ================= */}
      <svg className="diag-svg--wide" viewBox="0 0 360 176" strokeWidth="1">
        <T {...L} className="diag-note diag-note--start" x="2" y="21.5" {...ASI.inputs} />
        <T {...L} className="diag-note diag-note--start" x="272" y="21.5" {...ASI.outside} />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="36" width="76" height="30" rx="2" />
          <T {...L} className="diag-label" x="40" y="50" {...ASI.mail} />
          <T {...L} className="diag-sub" x="40" y="60" {...ASI.mailSub} />
        </g>
        <line className="diag-wire" x1="78" y1="51" x2="84" y2="51" />
        <path className="diag-head" d="M85 47 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="74" width="76" height="30" rx="2" />
          <T {...L} className="diag-label" x="40" y="88" {...ASI.voice} />
          <T {...L} className="diag-sub" x="40" y="98" {...ASI.voiceSub} />
        </g>
        <line className="diag-wire" x1="78" y1="89" x2="84" y2="89" />
        <path className="diag-head" d="M85 85 l6 4 -6 4" />

        <rect className="diag-box diag-box--frame" x="90" y="8" width="166" height="140" rx="2" />
        <rect className="diag-frame-bar" x="90.5" y="8.5" width="165" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="90" y1="28.5" x2="256" y2="28.5" />
        <T {...L} className="diag-note diag-note--start" x="98" y="21.5" {...ASI.own} />
        <text className="diag-note diag-note--end diag-accent" x="248" y="21.5">FastAPI</text>

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="98" y="36" width="150" height="30" rx="2" />
          <IconDb x={108} y={50} />
          <T {...L} className="diag-label" x="177" y="50" {...ASI.memory} />
          <T {...L} className="diag-sub" x="177" y="60" {...ASI.memorySub} />
        </g>
        {/* the engine asks the memory, and hands every proposal to a person */}
        <path className="diag-head" d="M169 72 l4 -5 4 5" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="98" y="74" width="150" height="30" rx="2" />
          <IconCode x={105} y={89} accent />
          <T {...L} className="diag-label" x="177" y="88" {...ASI.engine} />
          <T {...L} className="diag-sub" x="177" y="98" {...ASI.engineSub} />
        </g>
        <path className="diag-head" d="M169 106 l4 5 4 -5" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="98" y="112" width="150" height="30" rx="2" />
          <IconCheck x={108} y={127} />
          <T {...L} className="diag-label" x="177" y="126" {...ASI.you} />
          <text className="diag-sub" x="177" y="136">panel · Telegram</text>
        </g>

        <line className="diag-wire" x1="248" y1="89" x2="265" y2="89" />
        <path className="diag-head" d="M266 85 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed diag-box--accent" x="272" y="74" width="86" height="30" rx="2" />
          <T {...L} className="diag-label" x="315" y="88" {...ASI.models} />
          <T {...L} className="diag-sub" x="315" y="98" {...ASI.modelsSub} />
        </g>
        <line className="diag-wire" x1="248" y1="127" x2="265" y2="127" />
        <path className="diag-head" d="M266 123 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="272" y="112" width="86" height="30" rx="2" />
          <T {...L} className="diag-label" x="315" y="126" {...ASI.send} />
          <T {...L} className="diag-sub" x="315" y="136" {...ASI.sendSub} />
        </g>

        <T {...L} className="diag-sub" x="180" y="163" {...ASI.thesis1} />
        <T {...L} className="diag-sub diag-accent" x="180" y="172" {...ASI.thesis2} />
      </svg>

      {/* ================= narrow: one column ================= */}
      <svg className="diag-svg--narrow" viewBox="0 0 230 290" strokeWidth="1">
        <T {...L} className="diag-note diag-note--start" x="2" y="10" {...ASI.inputs} />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="16" width="108" height="30" rx="2" />
          <T {...L} className="diag-label" x="56" y="30" {...ASI.mail} />
          <T {...L} className="diag-sub" x="56" y="40" {...ASI.mailSub} />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="120" y="16" width="108" height="30" rx="2" />
          <T {...L} className="diag-label" x="174" y="30" {...ASI.voice} />
          <T {...L} className="diag-sub" x="174" y="40" {...ASI.voiceSub} />
        </g>
        <path className="diag-wire" d="M56 46 v7 M174 46 v7" />
        <path className="diag-head" d="M52 54 l4 6 4 -6" />
        <path className="diag-head" d="M170 54 l4 6 4 -6" />

        <rect className="diag-box diag-box--frame" x="2" y="60" width="226" height="142" rx="2" />
        <rect className="diag-frame-bar" x="2.5" y="60.5" width="225" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="2" y1="80.5" x2="228" y2="80.5" />
        <T {...L} className="diag-note diag-note--start" x="10" y="73.5" {...ASI.own} />
        <text className="diag-note diag-note--end diag-accent" x="220" y="73.5">FastAPI</text>

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="10" y="88" width="196" height="30" rx="2" />
          <IconDb x={20} y={102} />
          <T {...L} className="diag-label" x="112" y="102" {...ASI.memory} />
          <T {...L} className="diag-sub" x="112" y="112" {...ASI.memorySub} />
        </g>
        <path className="diag-head" d="M104 124 l4 -5 4 5" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="10" y="126" width="196" height="30" rx="2" />
          <IconCode x={17} y={141} accent />
          <T {...L} className="diag-label" x="112" y="140" {...ASI.engine} />
          <T {...L} className="diag-sub" x="112" y="150" {...ASI.engineSub} />
        </g>
        <path className="diag-head" d="M104 158 l4 5 4 -5" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="10" y="164" width="196" height="30" rx="2" />
          <IconCheck x={20} y={179} />
          <T {...L} className="diag-label" x="112" y="178" {...ASI.you} />
          <text className="diag-sub" x="112" y="188">panel · Telegram</text>
        </g>

        {/* the engine reaches the models down the right gutter; the send
            leaves from the person's box */}
        <path className="diag-wire" d="M206 141 h11 v80 M55 194 v27" />
        <path className="diag-head" d="M213 221 l4 6 4 -6" />
        <path className="diag-head" d="M51 221 l4 6 4 -6" />
        <T {...L} className="diag-note diag-note--start" x="2" y="216" {...ASI.outside} />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="227" width="106" height="30" rx="2" />
          <T {...L} className="diag-label" x="55" y="241" {...ASI.send} />
          <T {...L} className="diag-sub" x="55" y="251" {...ASI.sendSub} />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed diag-box--accent" x="122" y="227" width="106" height="30" rx="2" />
          <T {...L} className="diag-label" x="170" y="241" {...ASI.models} />
          <T {...L} className="diag-sub" x="170" y="251" {...ASI.modelsSub} />
        </g>

        <T {...L} className="diag-sub" x="115" y="274" {...ASI.thesis1} />
        <T {...L} className="diag-sub diag-accent" x="115" y="284" {...ASI.thesis2} />
      </svg>
    </figure>
  );
}

// Argenta: what comes in, the one Spring Boot application, and what it uses.
// Inputs (web, Telegram) are part of the system, so solid; dashed is kept for
// what is not ours, as in the assistant's sketch: the AI providers. Blue marks
// the only two places AI is involved (the router and the models): every figure
// comes from the core, without AI, and the line under the drawing says so.
// The services hang off one bus from the application's edge, not row to row:
// everything uses the database, and the fund-composition sidecar (the one
// piece in Python) is called by the core, weekly and on demand, so row pairs
// would say false things. No arrows inside the frame either: the core, the
// jobs and the router call each other every which way, and arrows there read
// as a chain of command. Only the router reaches the models.
// Telegram voice goes through the router like any other AI task. No machine or
// local model names. Facts checked against the Argenta repo on 18 Dec 2026.
//
// Two drawings of the same thing, like the assistant's: three columns from
// 621px, a vertical stack below. Shrunk onto a phone, the wide drawing put its
// subtitles at ~6.6px.
const ARG = {
  inputs: { es: "ENTRADAS", en: "INPUTS", fr: "ENTRÉES" },
  services: { es: "SERVICIOS", en: "SERVICES", fr: "SERVICES" },
  voice: { es: "texto y voz", en: "text and voice", fr: "texte et voix" },
  core: { es: "núcleo", en: "core", fr: "noyau" },
  coreSub: { es: "los cálculos, sin IA", en: "every figure, no AI", fr: "les calculs, sans IA" },
  jobs: { es: "tareas", en: "jobs", fr: "tâches" },
  jobsSub: { es: "~30 automáticas", en: "~30 scheduled", fr: "~30 planifiées" },
  router: { es: "router IA", en: "AI router", fr: "routeur IA" },
  routerSub: { es: "elige proveedor y respaldo", en: "picks provider and fallback", fr: "choisit modèle et secours" },
  data: { es: "datos", en: "data", fr: "données" },
  funds: { es: "composición", en: "holdings", fr: "composition" },
  fundsSub: { es: "de fondos · Python", en: "of funds · Python", fr: "des fonds · Python" },
  models: { es: "modelos IA", en: "AI models", fr: "modèles IA" },
  thesis1: {
    es: "los números los calcula el código",
    en: "the code computes every number",
    fr: "le code calcule tous les chiffres",
  },
  thesis2: { es: "la IA solo redacta y conversa", en: "AI only writes and talks", fr: "l'IA ne fait que rédiger et dialoguer" },
};

export function ArgentaDiagram({ locale = "es" }: { locale?: Locale }) {
  const L = { locale, as: "text" as const };
  return (
    <figure className="card__diagram" aria-hidden="true">
      <div className="card__diagram-head">
        <T
          locale={locale}
          className="card__diagram-k mono"
          es="// arquitectura"
          en="// architecture"
          fr="// architecture"
        />
        <span className="card__diagram-tag mono">Java 21 · JWT</span>
      </div>

      {/* ================= wide: three columns ================= */}
      <svg className="diag-svg--wide" viewBox="0 0 360 176" strokeWidth="1">
        <T {...L} className="diag-note diag-note--start" x="2" y="21.5" {...ARG.inputs} />
        <T {...L} className="diag-note diag-note--start" x="272" y="21.5" {...ARG.services} />

        {/* inputs → the application */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="36" width="76" height="30" rx="2" />
          <text className="diag-label" x="40" y="50">web</text>
          <text className="diag-sub" x="40" y="60">React · PWA</text>
        </g>
        <line className="diag-wire" x1="78" y1="51" x2="84" y2="51" />
        <path className="diag-head" d="M85 47 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="74" width="76" height="30" rx="2" />
          <text className="diag-label" x="40" y="88">Telegram</text>
          <T {...L} className="diag-sub" x="40" y="98" {...ARG.voice} />
        </g>
        <line className="diag-wire" x1="78" y1="89" x2="84" y2="89" />
        <path className="diag-head" d="M85 85 l6 4 -6 4" />

        {/* the application */}
        <rect className="diag-box diag-box--frame" x="90" y="8" width="166" height="140" rx="2" />
        <rect className="diag-frame-bar" x="90.5" y="8.5" width="165" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="90" y1="28.5" x2="256" y2="28.5" />
        <text className="diag-note diag-note--start" x="98" y="21.5">ARGENTA</text>
        <text className="diag-note diag-note--end diag-accent" x="248" y="21.5">Spring Boot</text>

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="98" y="36" width="150" height="30" rx="2" />
          <IconCode x={108} y={50} />
          <T {...L} className="diag-label" x="177" y="50" {...ARG.core} />
          <T {...L} className="diag-sub" x="177" y="60" {...ARG.coreSub} />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="98" y="74" width="150" height="30" rx="2" />
          <IconClock x={107} y={89} />
          <T {...L} className="diag-label" x="177" y="88" {...ARG.jobs} />
          <T {...L} className="diag-sub" x="177" y="98" {...ARG.jobsSub} />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="98" y="112" width="150" height="30" rx="2" />
          <IconFork x={107} y={127} />
          <T {...L} className="diag-label" x="177" y="126" {...ARG.router} />
          <T {...L} className="diag-sub" x="177" y="136" {...ARG.routerSub} />
        </g>

        {/* one bus from the application's edge to the data and the funds */}
        <path className="diag-wire" d="M256 70 h6 M262 51 v38 M262 51 h3 M262 89 h3" />
        <path className="diag-head" d="M266 47 l6 4 -6 4" />
        <path className="diag-head" d="M266 85 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="272" y="36" width="86" height="30" rx="2" />
          <IconDb x={281} y={50} />
          <T {...L} className="diag-label" x="320" y="50" {...ARG.data} />
          <text className="diag-sub" x="320" y="60">PostgreSQL</text>
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="272" y="74" width="86" height="30" rx="2" />
          <T {...L} className="diag-label" x="315" y="88" {...ARG.funds} />
          <T {...L} className="diag-sub" x="315" y="98" {...ARG.fundsSub} />
        </g>

        {/* the router is the only way to a model */}
        <line className="diag-wire" x1="248" y1="127" x2="265" y2="127" />
        <path className="diag-head" d="M266 123 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed diag-box--accent" x="272" y="112" width="86" height="30" rx="2" />
          <T {...L} className="diag-label" x="315" y="126" {...ARG.models} />
          <text className="diag-sub" x="315" y="136">Claude, OpenAI…</text>
        </g>

        <T {...L} className="diag-sub" x="180" y="163" {...ARG.thesis1} />
        <T {...L} className="diag-sub diag-accent" x="180" y="172" {...ARG.thesis2} />
      </svg>

      {/* ================= narrow: one column ================= */}
      <svg className="diag-svg--narrow" viewBox="0 0 230 324" strokeWidth="1">
        <T {...L} className="diag-note diag-note--start" x="2" y="10" {...ARG.inputs} />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="16" width="108" height="30" rx="2" />
          <text className="diag-label" x="56" y="30">web</text>
          <text className="diag-sub" x="56" y="40">React · PWA</text>
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="120" y="16" width="108" height="30" rx="2" />
          <text className="diag-label" x="174" y="30">Telegram</text>
          <T {...L} className="diag-sub" x="174" y="40" {...ARG.voice} />
        </g>
        <path className="diag-wire" d="M56 46 v7 M174 46 v7" />
        <path className="diag-head" d="M52 54 l4 6 4 -6" />
        <path className="diag-head" d="M170 54 l4 6 4 -6" />

        <rect className="diag-box diag-box--frame" x="2" y="60" width="226" height="142" rx="2" />
        <rect className="diag-frame-bar" x="2.5" y="60.5" width="225" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="2" y1="80.5" x2="228" y2="80.5" />
        <text className="diag-note diag-note--start" x="10" y="73.5">ARGENTA</text>
        <text className="diag-note diag-note--end diag-accent" x="220" y="73.5">Spring Boot</text>

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="10" y="88" width="210" height="30" rx="2" />
          <IconCode x={20} y={102} />
          <T {...L} className="diag-label" x="119" y="102" {...ARG.core} />
          <T {...L} className="diag-sub" x="119" y="112" {...ARG.coreSub} />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="10" y="126" width="210" height="30" rx="2" />
          <IconClock x={19} y={141} />
          <T {...L} className="diag-label" x="119" y="140" {...ARG.jobs} />
          <T {...L} className="diag-sub" x="119" y="150" {...ARG.jobsSub} />
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="10" y="164" width="210" height="30" rx="2" />
          <IconFork x={19} y={179} />
          <T {...L} className="diag-label" x="119" y="178" {...ARG.router} />
          <T {...L} className="diag-sub" x="119" y="188" {...ARG.routerSub} />
        </g>

        {/* the application drops to the data and the funds; only the router
            reaches the models, so their line starts at the router itself */}
        <path className="diag-wire" d="M56 202 v19 M174 202 v19 M115 194 v66" />
        <path className="diag-head" d="M52 221 l4 6 4 -6" />
        <path className="diag-head" d="M170 221 l4 6 4 -6" />
        <T {...L} className="diag-note diag-note--start" x="2" y="221" {...ARG.services} />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="2" y="227" width="106" height="30" rx="2" />
          <IconDb x={12} y={241} />
          <T {...L} className="diag-label" x="59" y="241" {...ARG.data} />
          <text className="diag-sub" x="59" y="251">PostgreSQL</text>
        </g>
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="122" y="227" width="106" height="30" rx="2" />
          <T {...L} className="diag-label" x="175" y="241" {...ARG.funds} />
          <T {...L} className="diag-sub" x="175" y="251" {...ARG.fundsSub} />
        </g>
        <path className="diag-head" d="M111 261 l4 6 4 -6" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed diag-box--accent" x="2" y="267" width="226" height="30" rx="2" />
          <T {...L} className="diag-label" x="115" y="281" {...ARG.models} />
          <text className="diag-sub" x="115" y="291">Claude, OpenAI…</text>
        </g>

        <T {...L} className="diag-sub" x="115" y="311" {...ARG.thesis1} />
        <T {...L} className="diag-sub diag-accent" x="115" y="321" {...ARG.thesis2} />
      </svg>
    </figure>
  );
}
