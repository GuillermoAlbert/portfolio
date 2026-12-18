import { T, type Locale } from "@/lib/i18n";

// Architecture sketches for the project cards and hero, drawn in the site's
// borders-only language: hairline boxes on --bg over a --surface-hi frame,
// 1px stroke micro-icons, mono labels, and dashed wires. Colors resolve through
// CSS variables so light and dark themes stay sharp. The SVGs are aria-hidden —
// the card description carries the same information as text.

// On card hover (motion layer 3) the wires light in data order — check-in →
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
      <svg viewBox="0 0 360 112" strokeWidth="1">
        {/* row 1: external check-in → Spring Boot API → PostgreSQL */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="4" width="102" height="32" rx="2" />
          <path className="diag-icon" d="M9 17 h3 l2 -4 l3 7 l2 -3 h3" />
          <text className="diag-label" x="62" y="19">check-in</text>
          <text className="diag-sub" x="53" y="30">wellness · RPE</text>
        </g>

        <line className="diag-wire" data-trace="1" x1="104" y1="20" x2="122" y2="20" />
        <path className="diag-head" data-trace="1" d="M123 16 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="130" y="4" width="114" height="32" rx="2" />
          <path className="diag-icon" d="M139 14 l-3 3 l3 3 M144 14 l3 3 l-3 3" />
          <text className="diag-label" x="195" y="19">Spring Boot</text>
          <text className="diag-sub" x="187" y="30">JWT · 21 REST</text>
        </g>

        <line className="diag-wire" data-trace="2" x1="244" y1="20" x2="262" y2="20" />
        <path className="diag-head" data-trace="2" d="M263 16 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="270" y="4" width="88" height="32" rx="2" />
          <ellipse className="diag-icon" cx="280" cy="14" rx="4" ry="1.8" />
          <path className="diag-icon" d="M276 14 v6 c0 1 1.8 1.8 4 1.8 s4 -0.8 4 -1.8 v-6" />
          <text className="diag-label" x="321" y="19">PostgreSQL</text>
          <text className="diag-sub" x="314" y="30">CHECK · UNIQUE</text>
        </g>

        {/* elbow down from PostgreSQL into the coach dashboard */}
        <path className="diag-wire" data-trace="3" d="M314 36 v18 h-127 v14" />
        <path className="diag-head" data-trace="3" d="M183 68 l4 6 4 -6" />

        {/* row 2: serving the coach */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="114" y="74" width="146" height="32" rx="2" />
          <path className="diag-icon diag-icon--accent" d="M123 93 v-4 M127 93 v-7 M131 93 v-5" />
          <text className="diag-label" x="196" y="89">dashboard · React</text>
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="187"
            y="100"
            es="entrenador · mapa dolor"
            en="coach · body pain map"
            fr="coach · carte douleur"
          />
        </g>

        {/* alert lamp: hollow square at rest, filled blue when the trace lands */}
        <rect className="diag-lamp" x="272" y="87" width="6" height="6" />
        <T
          locale={locale}
          as="text"
          className="diag-note diag-note--start"
          x="284"
          y="93"
          es="alertas"
          en="alerts"
          fr="alertes"
        />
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
    <figure className="card__diagram diag-run" aria-hidden="true">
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
      <svg viewBox="0 0 320 112" strokeWidth="1">
        {/* row 1: input → agent */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="2" width="128" height="24" rx="2" />
          <path className="diag-icon" d="M10 11 l3 3 l-3 3 M15 17 h4" />
          <T
            locale={locale}
            as="text"
            className="diag-label"
            x="72"
            y="17"
            es="especificación"
            en="written spec"
            fr="spécification"
          />
        </g>

        <line className="diag-wire" data-run="1" x1="130" y1="14" x2="154" y2="14" />
        <path className="diag-head" data-run="1" d="M155 10 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="164" y="2" width="128" height="24" rx="2" />
          <path className="diag-icon" d="M174 10 v8 M170 14 h8" />
          <T
            locale={locale}
            as="text"
            className="diag-label"
            x="234"
            y="17"
            es="IA agéntica"
            en="agentic AI"
            fr="IA agentique"
          />
        </g>

        {/* down into verification */}
        <line className="diag-wire" data-run="2" x1="196" y1="26" x2="196" y2="50" />
        <path className="diag-head" data-run="2" d="M192 51 l4 6 4 -6" />

        {/* feedback: verification kicks it back until it passes */}
        <line className="diag-wire" data-run="3" x1="260" y1="58" x2="260" y2="34" />
        <path className="diag-head" data-run="3" d="M256 33 l4 -6 4 6" />
        <T
          locale={locale}
          as="text"
          className="diag-note diag-note--start"
          x="268"
          y="45"
          es="itera"
          en="iterate"
          fr="itère"
        />

        {/* row 2: verification → production */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="164" y="58" width="128" height="24" rx="2" />
          <path className="diag-icon" d="M171 67 l3 -2 l3 2 v3 c0 2 -3 3.5 -3 3.5 s-3 -1.5 -3 -3.5 z" />
          <T
            locale={locale}
            as="text"
            className="diag-label"
            x="228"
            y="73"
            es="verificación"
            en="verification"
            fr="vérification"
          />
        </g>

        {/* verdicts: ✗ on the first trip, ✓ on the second (hidden at rest) */}
        <path className="diag-mark diag-mark--fail" d="M274.5 66.5 l7 7 M281.5 66.5 l-7 7" />
        <path className="diag-mark diag-mark--pass" d="M273.5 70.5 l3 3 l6 -7" />

        <line className="diag-wire" data-run="4" x1="164" y1="70" x2="140" y2="70" />
        <path className="diag-head" data-run="4" d="M139 66 l-6 4 6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="2" y="58" width="128" height="24" rx="2" />
          <rect className="diag-icon diag-icon--accent" x="11" y="66" width="7" height="7" rx="1" />
          <T
            locale={locale}
            as="text"
            className="diag-label"
            x="72"
            y="73"
            es="producción"
            en="production"
            fr="production"
          />
        </g>

        {/* the packet: a 4-unit square moved by CSS transform along the wires */}
        <rect className="diag-packet" x="-2" y="-2" width="4" height="4" />

        <T
          locale={locale}
          as="text"
          className="diag-note"
          x="228"
          y="100"
          es="tests · revisión · monitorización"
          en="tests · review · monitoring"
          fr="tests · revue · supervision"
        />
      </svg>
    </figure>
  );
}

// Homelab topology: Tailscale WireGuard entry on the left, Proxmox VE host
// frame with header strip and 15 LXC containers (4 named + 11 compact chips),
// and encrypted off-site backups exiting bottom-left.
// On card hover (motion layer 3) the host boots: data-boot 1 → 9 flash blue in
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
      <svg viewBox="0 0 360 144" strokeWidth="1">
        {/* ---- outside the host: private entry ---- */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="34" width="88" height="32" rx="2" />
          <path className="diag-icon" d="M10 43 l3.5 -2 l3.5 2 v3.5 c0 2.5 -3.5 4 -3.5 4 s-3.5 -1.5 -3.5 -4 z" />
          <text className="diag-label" x="53" y="49">Tailscale</text>
          <text className="diag-sub" x="46" y="60">WireGuard VPN</text>
        </g>

        <line className="diag-wire" x1="90" y1="50" x2="110" y2="50" />
        <path className="diag-head" d="M111 46 l6 4 -6 4" />

        {/* ---- the Proxmox host frame with header bar ---- */}
        <rect className="diag-box diag-box--frame" x="118" y="8" width="240" height="130" rx="2" />
        <rect className="diag-frame-bar" x="118.5" y="8.5" width="239" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="118" y1="28.5" x2="358" y2="28.5" />
        <rect className="diag-icon" x="126" y="16.5" width="4" height="4" />
        <rect className="diag-icon" x="133" y="16.5" width="4" height="4" />
        <text className="diag-note diag-note--start" x="144" y="21.5">PROXMOX VE</text>
        <text className="diag-note diag-note--end diag-accent" x="350" y="21.5">15× LXC</text>

        {/* row 1: ETL → PostgreSQL */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="1" x="126" y="36" width="102" height="30" rx="2" />
          <path className="diag-icon" d="M133 48 h8 M138 45 l3 3 -3 3" />
          <text className="diag-label" x="184" y="50">ETL · LLM</text>
          <text className="diag-sub" x="177" y="60">Python · Catapult</text>
        </g>

        <line className="diag-wire" x1="228" y1="51" x2="241" y2="51" />
        <path className="diag-head" d="M242 47 l5 4 -5 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="2" x="248" y="36" width="102" height="30" rx="2" />
          <ellipse className="diag-icon" cx="258" cy="45" rx="3.8" ry="1.6" />
          <path className="diag-icon" d="M254.2 45 v5.5 c0 0.9 1.7 1.6 3.8 1.6 s3.8 -0.7 3.8 -1.6 v-5.5" />
          <text className="diag-label" x="306" y="50">PostgreSQL</text>
          <text className="diag-sub" x="299" y="60">+ Power BI</text>
        </g>

        {/* row 2: Docker · Monitoring */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="3" x="126" y="72" width="102" height="30" rx="2" />
          <rect className="diag-icon" x="133" y="80" width="7" height="7" rx="1" />
          <text className="diag-label" x="184" y="86">Docker</text>
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="177"
            y="96"
            es="apps · servicios"
            en="apps · services"
            fr="apps · services"
          />
        </g>

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" data-boot="4" x="248" y="72" width="102" height="30" rx="2" />
          <path className="diag-icon" d="M254 85 h3 l2 -4 l2.5 6 l1.5 -2 h3" />
          <text className="diag-label" x="306" y="86">monitoring</text>
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="299"
            y="96"
            es="alertas · logs"
            en="alerts · logs"
            fr="alertes · logs"
          />
        </g>

        {/* row 3: the 11 remaining LXC containers (05..15) */}
        <g className="diag-node">
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="5" x="126" y="112" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="137" y="123">05</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="6" x="152" y="112" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="163" y="123">06</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="7" x="178" y="112" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="189" y="123">07</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="8" x="204" y="112" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="215" y="123">…</text>
          <rect className="diag-box diag-box--soft diag-box--fill" data-boot="9" x="230" y="112" width="22" height="16" rx="1.5" />
          <text className="diag-sub" x="241" y="123">15</text>
          <T
            locale={locale}
            as="text"
            className="diag-note diag-note--start"
            x="260"
            y="123"
            es="+ 11 más"
            en="+ 11 more"
            fr="+ 11 autres"
          />
        </g>

        {/* ---- outside the host: encrypted off-site backups ---- */}
        <line className="diag-wire" data-boot="out" x1="118" y1="118" x2="98" y2="118" />
        <path className="diag-head" data-boot="out" d="M97 114 l-6 4 6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="102" width="88" height="32" rx="2" />
          <rect className="diag-icon" x="10" y="115" width="7" height="5" rx="0.8" />
          <path className="diag-icon" d="M11.5 115 v-2 a2 2 0 0 1 4 0 v2" />
          <text className="diag-label" x="53" y="117">backups</text>
          <text className="diag-sub" x="46" y="128">off-site · enc</text>
        </g>
      </svg>
    </figure>
  );
}

// Operations assistant: what stays inside the business's own network and what
// leaves it. Everything in the frame runs on its own machines (the RAG index,
// the embeddings, the rules); the model sits outside, dashed, and only gets
// what each answer needs. Nothing goes out without a person's click: the one
// SMTP exit only runs on a named human confirmation, and the action is logged
// before anything is sent.
// Facts checked against the assistant's repo on 18 Dec 2026. No names, sector
// or hosts: the business stays unrecognisable, as in the video.
export function AsistenteDiagram({ locale = "es" }: { locale?: Locale }) {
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
        <span className="card__diagram-tag mono">RAG · human-in-the-loop</span>
      </div>
      <svg viewBox="0 0 360 146" strokeWidth="1">
        {/* ---- the business's own network ---- */}
        <rect className="diag-box diag-box--frame" x="2" y="8" width="258" height="132" rx="2" />
        <rect className="diag-frame-bar" x="2.5" y="8.5" width="257" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="2" y1="28.5" x2="260" y2="28.5" />
        <T
          locale={locale}
          as="text"
          className="diag-note diag-note--start"
          x="10"
          y="21.5"
          es="RED PROPIA"
          en="OWN NETWORK"
          fr="RÉSEAU PROPRE"
        />

        {/* row 1: inputs → the rules engine */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="10" y="36" width="112" height="32" rx="2" />
          <T locale={locale} as="text" className="diag-label" x="66" y="51" es="entradas" en="inputs" fr="entrées" />
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="66"
            y="62"
            es="correo, agenda, voz"
            en="email, calendar, voice"
            fr="e-mail, agenda, voix"
          />
        </g>

        <line className="diag-wire" x1="122" y1="52" x2="128" y2="52" />
        <path className="diag-head" d="M129 48 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="136" y="36" width="116" height="32" rx="2" />
          <path className="diag-icon" d="M145 47 l-3 3 l3 3 M150 47 l3 3 l-3 3" />
          <text className="diag-label" x="200" y="51">FastAPI</text>
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="200"
            y="62"
            es="reglas · ejecutor"
            en="rules · executor"
            fr="règles · exécuteur"
          />
        </g>

        {/* the engine asks the local index (elbow left, under the inputs) */}
        <path className="diag-wire" d="M150 68 v12 h-84 v10" />
        <path className="diag-head" d="M62 90 l4 6 4 -6" />

        {/* the engine hands every proposal to a person */}
        <line className="diag-wire" x1="226" y1="68" x2="226" y2="90" />
        <path className="diag-head" d="M222 90 l4 6 4 -6" />

        {/* row 2: the local index · the person */}
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="10" y="96" width="112" height="32" rx="2" />
          <ellipse className="diag-icon" cx="21" cy="106" rx="3.8" ry="1.6" />
          <path className="diag-icon" d="M17.2 106 v5.5 c0 0.9 1.7 1.6 3.8 1.6 s3.8 -0.7 3.8 -1.6 v-5.5" />
          <text className="diag-label" x="72" y="111">pgvector</text>
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="72"
            y="122"
            es="embeddings locales"
            en="local embeddings"
            fr="embeddings locaux"
          />
        </g>

        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="136" y="96" width="116" height="32" rx="2" />
          <path className="diag-icon diag-icon--accent" d="M143 112 l3 3 l6 -7" />
          <T
            locale={locale}
            as="text"
            className="diag-label"
            x="200"
            y="111"
            es="tú confirmas"
            en="you confirm"
            fr="vous validez"
          />
          <text className="diag-sub" x="200" y="122">panel · Telegram</text>
        </g>

        {/* ---- outside: the model, and what leaves only with a click ---- */}
        <line className="diag-wire" x1="252" y1="52" x2="264" y2="52" />
        <path className="diag-head" d="M265 48 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="272" y="36" width="86" height="32" rx="2" />
          <text className="diag-label" x="315" y="51">LLM</text>
          <text className="diag-sub" x="315" y="62">Claude · OpenAI</text>
        </g>
        <T
          locale={locale}
          as="text"
          className="diag-sub"
          x="315"
          y="80"
          es="solo lo necesario"
          en="only what it needs"
          fr="le strict nécessaire"
        />

        <line className="diag-wire" x1="252" y1="112" x2="264" y2="112" />
        <path className="diag-head" d="M265 108 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="272" y="96" width="86" height="32" rx="2" />
          <T locale={locale} as="text" className="diag-label" x="315" y="111" es="salida" en="out" fr="sortie" />
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="315"
            y="122"
            es="con tu clic"
            en="on your click"
            fr="sur votre clic"
          />
        </g>
      </svg>
    </figure>
  );
}

// Argenta: one Spring Boot monolith in the middle. The core computes every
// figure deterministically; the scheduled jobs and the AI router live in the
// same process, and the model only writes or interprets on top, picked per
// task with up to two fallbacks. The web and the Telegram bot are two doors
// into that same core (the bot is a module of the backend, not a service).
// The fund X-ray is the one separate process: a local Python sidecar the
// weekly job calls over HTTP. Facts checked against the Argenta repo on
// 18 Dec 2026; the public source of fund data is left unnamed on purpose.
export function ArgentaDiagram({ locale = "es" }: { locale?: Locale }) {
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
      <svg viewBox="0 0 360 152" strokeWidth="1">
        {/* ---- two clients, one core ---- */}
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="36" width="92" height="30" rx="2" />
          <text className="diag-label" x="48" y="50">web · PWA</text>
          <text className="diag-sub" x="48" y="60">React · Vite</text>
        </g>
        <line className="diag-wire" x1="94" y1="46" x2="106" y2="46" />
        <path className="diag-head" d="M107 42 l6 4 -6 4" />

        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="2" y="74" width="92" height="30" rx="2" />
          <text className="diag-label" x="48" y="88">Telegram</text>
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="48"
            y="98"
            es="texto · voz"
            en="text · voice"
            fr="texte · voix"
          />
        </g>
        <path className="diag-wire" d="M94 89 h4 v-31 h8" />
        <path className="diag-head" d="M107 54 l6 4 -6 4" />

        {/* ---- the monolith ---- */}
        <rect className="diag-box diag-box--frame" x="106" y="8" width="148" height="140" rx="2" />
        <rect className="diag-frame-bar" x="106.5" y="8.5" width="147" height="20" rx="1.5" />
        <line className="diag-frame-rule" x1="106" y1="28.5" x2="254" y2="28.5" />
        <text className="diag-note diag-note--start" x="114" y="21.5">SPRING BOOT</text>
        <T
          locale={locale}
          as="text"
          className="diag-note diag-note--end diag-accent"
          x="246"
          y="21.5"
          es="monolito"
          en="monolith"
          fr="monolithe"
        />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="114" y="36" width="132" height="30" rx="2" />
          <path className="diag-icon" d="M123 47 l-3 3 l3 3 M128 47 l3 3 l-3 3" />
          <T locale={locale} as="text" className="diag-label" x="184" y="50" es="núcleo" en="core" fr="noyau" />
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="184"
            y="60"
            es="cifras deterministas"
            en="deterministic figures"
            fr="chiffres déterministes"
          />
        </g>

        {/* the jobs drive the core and the router */}
        <path className="diag-head" d="M176 72 l4 -5 4 5" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="114" y="74" width="132" height="30" rx="2" />
          <circle className="diag-icon" cx="123" cy="89" r="3.6" />
          <path className="diag-icon" d="M123 87 v2 h1.8" />
          <T locale={locale} as="text" className="diag-label" x="184" y="88" es="tareas" en="jobs" fr="tâches" />
          <text className="diag-sub" x="184" y="98">@Scheduled · ~30</text>
        </g>
        <path className="diag-head" d="M176 106 l4 5 4 -5" />

        <g className="diag-node">
          <rect className="diag-box diag-box--fill diag-box--accent" x="114" y="112" width="132" height="30" rx="2" />
          <path className="diag-icon diag-icon--accent" d="M119 127 h4 l4 -4 h3 M123 127 l4 4 h3" />
          <T locale={locale} as="text" className="diag-label" x="184" y="126" es="router IA" en="AI router" fr="routeur IA" />
          <T
            locale={locale}
            as="text"
            className="diag-sub"
            x="184"
            y="136"
            es="proveedor + 2 respaldos"
            en="provider + 2 fallbacks"
            fr="fournisseur + 2 secours"
          />
        </g>

        {/* ---- what the monolith talks to ---- */}
        <line className="diag-wire" x1="246" y1="51" x2="258" y2="51" />
        <path className="diag-head" d="M259 47 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="266" y="36" width="92" height="30" rx="2" />
          <ellipse className="diag-icon" cx="275" cy="46" rx="3.8" ry="1.6" />
          <path className="diag-icon" d="M271.2 46 v5.5 c0 0.9 1.7 1.6 3.8 1.6 s3.8 -0.7 3.8 -1.6 v-5.5" />
          <text className="diag-label" x="318" y="50">PostgreSQL</text>
          <text className="diag-sub" x="318" y="60">Liquibase</text>
        </g>

        <line className="diag-wire" x1="246" y1="89" x2="258" y2="89" />
        <path className="diag-head" d="M259 85 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--fill" x="266" y="74" width="92" height="30" rx="2" />
          <text className="diag-label" x="312" y="88">X-Ray</text>
          <text className="diag-sub" x="312" y="98">Python · FastAPI</text>
        </g>

        <line className="diag-wire" x1="246" y1="127" x2="258" y2="127" />
        <path className="diag-head" d="M259 123 l6 4 -6 4" />
        <g className="diag-node">
          <rect className="diag-box diag-box--dashed" x="266" y="112" width="92" height="30" rx="2" />
          <text className="diag-label" x="312" y="126">LLM</text>
          <text className="diag-sub" x="312" y="136">Claude, OpenAI…</text>
        </g>
      </svg>
    </figure>
  );
}
