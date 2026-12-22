// Product marks for the tools this site names, in their own colours.
//
// Rules, so this never grows into a logo wall:
// · A mark is a small glyph at text size, next to the name it belongs to, never
//   on its own: the word carries the meaning, the mark only makes it faster to
//   find (hence aria-hidden).
// · Brand colour is the one exception to the site's single accent (Guillermo's
//   call, 22 Dec 2026), and it stops at the glyph: name, border and background
//   keep the site's tokens. T3 Code and Opencode are black-and-white brands, so
//   they take the ink (.mark sets it) and flip with the theme.
// · Two places only: where a tool does its job in a sketch (the agents under
//   the hero's workflow, Proxmox as the frame of its own topology) and the AI
//   row of the Stack, where every *product* has one and the concepts (API,
//   MCP, agents) don't.
//
// · Contact links (GitHub, LinkedIn, email, phone) follow the first rule and not
//   the second: they are the page's actions, so they stay in the link's own
//   colour and turn blue with it on hover. There the mark takes the place of
//   the ↗ instead of joining it: mark + word + arrow is one sign too many. Email
//   and phone are no brand's, so they are drawn in the sketches' thin stroke.
//
// The paths live once per page in <MarkSprite/> and are drawn with <use>, so a
// repeated mark costs a reference and not another copy of its outline. Inline
// SVG and not a CSS mask: masks paint a background, and browsers strip
// backgrounds when printing.
//
// Sources: Simple Icons (Proxmox, Claude Code, GitHub, LinkedIn), LobeHub Icons (Codex, Opencode,
// Antigravity), pingdotgg/t3code (T3 Code, glyph without its app-icon square).
// They are their owners' trademarks, used here to name the tool.
// Antigravity's own file blends its colours with a mask and eleven blur
// filters; at 12px two gradients read the same and cost nothing to paint.
type Layer = { d: string; fill?: string; line?: true };
type MarkDef = { viewBox: string; rule?: "nonzero" | "evenodd"; layers: Layer[] };

const ANTIGRAVITY = "M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z";

// A layer without a fill takes the ink; a `line` one is stroked, not filled.
const MARKS = {
  proxmox: {
    viewBox: "0 0 24 24",
    layers: [
      { d: "M4.928 1.825c-1.09.553-1.09.64-.07 1.78 5.655 6.295 7.004 7.782 7.107 7.782.139.017 7.971-8.542 8.058-8.801.034-.07-.208-.312-.519-.536-.415-.312-.864-.433-1.712-.467-1.59-.104-2.144.242-4.115 2.455-.899 1.003-1.66 1.833-1.66 1.833-.017 0-.76-.813-1.642-1.798S8.473 2.1 8.127 1.91c-.796-.45-2.421-.484-3.2-.086zM7.954 16.973c-2.144 2.369-3.908 4.374-3.943 4.46-.034.07.208.312.52.537.414.311.864.432 1.711.467 1.574.103 2.161-.26 4.15-2.508.864-.968 1.608-1.78 1.625-1.78s.761.812 1.643 1.798c2.023 2.248 2.559 2.576 4.132 2.49.848-.035 1.297-.156 1.712-.467.311-.225.553-.467.519-.536-.087-.26-7.92-8.819-8.058-8.801-.069 0-1.867 1.954-4.011 4.34z" },
      { d: "M1.297 4.367C.45 4.695 0 5.007 0 5.248c0 .121 1.331 1.678 2.94 3.459 1.625 1.78 2.939 3.268 2.939 3.302 0 .035-1.331 1.522-2.94 3.303C1.314 17.11.017 18.683.035 18.822c.086.467 1.504 1.055 2.541 1.055 1.678-.018 2.058-.312 5.603-4.202 1.78-1.954 3.233-3.614 3.233-3.666 0-.069-1.435-1.694-3.199-3.63-2.3-2.508-3.423-3.632-3.96-3.874-.812-.398-2.126-.467-2.956-.138zm18.467.12c-.502.26-1.764 1.505-3.943 3.891-1.763 1.937-3.199 3.562-3.199 3.631 0 .07 1.453 1.712 3.234 3.666 3.544 3.89 3.925 4.184 5.602 4.202 1.038 0 2.455-.588 2.542-1.055.017-.156-1.28-1.712-2.905-3.493-1.608-1.78-2.94-3.285-2.94-3.32 0-.034 1.332-1.539 2.94-3.32C22.72 6.91 24.017 5.352 24 5.214c-.087-.45-1.366-.968-2.473-1.038-.795-.034-1.21.035-1.763.312z", fill: "#e57000" },
    ],
  },
  claudecode: {
    viewBox: "0 0 24 24",
    layers: [{ d: "M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z", fill: "#d97757" }],
  },
  codex: {
    viewBox: "0 0 24 24",
    layers: [{ d: "M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z", fill: "url(#mark-codex-fill)" }],
  },
  opencode: {
    viewBox: "0 0 24 24",
    layers: [{ d: "M16 6H8v12h8V6zm4 16H4V2h16v20z" }],
  },
  t3code: {
    viewBox: "15 29 95.5 73",
    // Its outline crosses itself: even-odd would punch a hole in the 3.
    rule: "nonzero",
    layers: [{ d: "M33.4509 93V47.56H15.5309V37H64.3309V47.56H46.4109V93H33.4509ZM86.7253 93.96C82.832 93.96 78.9653 93.4533 75.1253 92.44C71.2853 91.3733 68.032 89.88 65.3653 87.96L70.4053 78.04C72.5386 79.5867 75.0186 80.8133 77.8453 81.72C80.672 82.6267 83.5253 83.08 86.4053 83.08C89.6586 83.08 92.2186 82.44 94.0853 81.16C95.952 79.88 96.8853 78.12 96.8853 75.88C96.8853 73.7467 96.0586 72.0667 94.4053 70.84C92.752 69.6133 90.0853 69 86.4053 69H80.4853V60.44L96.0853 42.76L97.5253 47.4H68.1653V37H107.365V45.4L91.8453 63.08L85.2853 59.32H89.0453C95.9253 59.32 101.125 60.8667 104.645 63.96C108.165 67.0533 109.925 71.0267 109.925 75.88C109.925 79.0267 109.099 81.9867 107.445 84.76C105.792 87.48 103.259 89.6933 99.8453 91.4C96.432 93.1067 92.0586 93.96 86.7253 93.96Z" }],
  },
  antigravity: {
    viewBox: "0 0 24 24",
    layers: [
      { d: ANTIGRAVITY, fill: "url(#mark-antigravity-arc)" },
      { d: ANTIGRAVITY, fill: "url(#mark-antigravity-legs)" },
    ],
  },
  github: {
    viewBox: "0 0 24 24",
    layers: [{ d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }],
  },
  linkedin: {
    viewBox: "0 0 24 24",
    layers: [{ d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" }],
  },
  email: {
    viewBox: "0 0 24 24",
    layers: [{ d: "M3 5h18v14H3z M3.5 6l8.5 7.5L20.5 6", line: true }],
  },
  phone: {
    viewBox: "0 0 24 24",
    layers: [
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        line: true,
      },
    ],
  },
} satisfies Record<string, MarkDef>;

export type MarkName = keyof typeof MARKS;

export function MarkSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mark-codex-fill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#b1a7ff" />
          <stop offset=".5" stopColor="#7a9dff" />
          <stop offset="1" stopColor="#3941ff" />
        </linearGradient>
        <linearGradient id="mark-antigravity-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset=".22" stopColor="#00b95c" />
          <stop offset=".46" stopColor="#fbbc04" />
          <stop offset=".72" stopColor="#fc413d" />
        </linearGradient>
        <linearGradient id="mark-antigravity-legs" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".08" stopColor="#3186ff" stopOpacity="0" />
          <stop offset=".6" stopColor="#3186ff" />
        </linearGradient>
      </defs>
      {Object.entries<MarkDef>(MARKS).map(([name, { viewBox, rule = "evenodd", layers }]) => (
        <symbol key={name} id={`mark-${name}`} viewBox={viewBox}>
          {layers.map(({ d, fill, line }, i) =>
            line ? (
              <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            ) : (
              <path key={i} d={d} fill={fill} fillRule={rule} />
            ),
          )}
        </symbol>
      ))}
    </svg>
  );
}

export function Mark({ name }: { name: MarkName }) {
  return (
    <svg className={`mark mark--${name}`} aria-hidden="true" focusable="false">
      <use href={`#mark-${name}`} />
    </svg>
  );
}
