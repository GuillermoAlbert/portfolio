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
