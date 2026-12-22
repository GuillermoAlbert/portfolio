import { T, type Locale } from "@/lib/i18n";
import { PROJECTS, type Project, type TagKind, type Tri } from "@/lib/projects";

// The dashed tags appear here too, two sections away from the Stack legend
// that decodes them (and these cards are deep-linkable), so each tag group
// carries the meaning in its accessible name. It says *tag*, not "dashed":
// six other things on this page are drawn with a dashed stroke (the conf.
// chip, the pivot chip, the email underline, diagram borders and rules) and
// none of them mean AI.
const TAGS_LABEL: Record<Locale, string> = {
  es: "Stack — la etiqueta punteada indica que lo uso con IA",
  en: "Stack — a dashed tag marks a tool I use with AI",
  fr: "Stack — l'étiquette pointillée indique un outil que j'utilise avec l'IA",
};

// A bare <div> is role=generic and cannot carry an accessible name, so the
// label above was being dropped on the floor — role="list" (+ role="listitem"
// children) gives it a role that exposes one, without needing the list-style
// resets a real <ul> would.
const tagsAria = (locale: Locale) => ({
  "aria-label": TAGS_LABEL[locale],
});

// Visible echo of the Stack legend, scoped to tags for the same reason.
// aria-hidden because the group label above already says it: one announcement
// per card beats the same sentence being read out on every dashed tag.
function TagsNote({ locale }: { locale: Locale }) {
  return (
    <span className="tags__note" aria-hidden="true">
      <span className="key key--dashed" />
      <T
        locale={locale}
        es="etiqueta punteada · con IA"
        en="dashed tag · with AI"
        fr="étiquette pointillée · avec l'IA"
      />
    </span>
  );
}

// Project walkthrough videos, one render per language. They sit where the
// other cards carry their diagram, and they never play on their own: the
// hero's MethodDiagram is the only thing on this site allowed to move at rest
// (motion layer 4), so this is click-to-play behind a poster. preload="none"
// keeps the page weightless until someone asks for it. They play with sound:
// playback only ever starts from a click (no autoplay), and a click is the
// user gesture browsers require for audio, so there is no reason to mute. Where each video comes from is noted with its project in
// lib/projects.tsx. What is made up in them (people, businesses, figures) is
// never said on screen: it reads as an excuse for a system that is real and in
// production, so the anonymity is silent.
//
// Why a "Watch" button instead of the native controls alone: Chrome paints its
// control bar — a dark gradient over the bottom third — on any paused video
// with `controls`, so the poster never read clean. The static HTML keeps
// `controls` (without JS that is how it plays); Interactions.tsx drops them on
// mount and brings them back with the first play. The button is a link to the
// file itself, so without JS it still opens the video. Same .btn as the other
// cards' actions: one style per function.
//
// Each language route renders its own video and WebP poster statically.
const VIDEO = (slug: string, l: Locale) => `/video/${slug}-${l}.mp4`;
const POSTER = (slug: string, l: Locale) => `/video/${slug}-${l}.webp`;

function ProjectVideo({
  locale,
  slug,
  label,
}: {
  locale: Locale;
  slug: string;
  label: Tri;
}) {
  return (
    <div className="card__media">
      <video
        className="card__video"
        controls
        playsInline
        preload="none"
        width={1920}
        height={1080}
        src={VIDEO(slug, locale)}
        poster={POSTER(slug, locale)}
        aria-label={label[locale]}
      />
      <div className="card__media-foot">
        <a className="btn card__play" href={VIDEO(slug, locale)} data-video-play>
          <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true">
            <path d="M0 0 L9 5 L0 10 Z" fill="currentColor" />
          </svg>
          <T locale={locale} es="Ver el vídeo" en="Watch the video" fr="Voir la vidéo" />
        </a>
        <T
          locale={locale}
          className="card__media-k mono"
          es="// vídeo · 1 min"
          en="// video · 1 min"
          fr="// vidéo · 1 min"
        />
      </div>
    </div>
  );
}

const TAG_CLASS: Record<TagKind, string> = {
  core: "tag",
  db: "tag tag--db",
  infra: "tag tag--infra",
  ai: "tag tag--ai",
  "ai-use": "tag tag--mut",
};

function Tags({ locale, tags }: { locale: Locale; tags: Project["tags"] }) {
  return (
    <div className="tags" role="list" {...tagsAria(locale)}>
      {tags.map(({ label, kind = "core" }) => (
        <span key={label} className={TAG_CLASS[kind]} role="listitem">
          {label}
        </span>
      ))}
    </div>
  );
}

function Links({ locale, links }: { locale: Locale; links: Project["links"] }) {
  if (!links?.length) return null;
  return (
    <div className="card__actions">
      {links.map(({ href, label }) => (
        <a key={href} className="btn" href={href} target="_blank" rel="noopener noreferrer">
          <T locale={locale} {...label} />{" "}
          <span className="arr" aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

// One template for every card. A wide card wraps its text in .card__body, its
// video and sketch in .card__side, and its figures, tags and links in
// .card__foot, so that from 980px the grid in globals.css can pair them in two
// rows: text with video, evidence with sketch. Below that the figures go back
// above the video by `order`. A regular card stays a flat flex column, where .card__actions' margin-top: auto pins the links to
// the bottom edge so the buttons of side-by-side cards line up.
function ProjectCard({ locale, project: p, index }: { locale: Locale; project: Project; index: number }) {
  const top = (
    <>
      <div className="card__top">
        <span className="card__idx">{String(index + 1).padStart(2, "0")}</span>
        <T locale={locale} className="card__year" {...p.years} />
      </div>
      {typeof p.title === "string" ? (
        <h3 className="card__title">{p.title}</h3>
      ) : (
        <T locale={locale} as="h3" className="card__title" {...p.title} />
      )}
      <T locale={locale} as="p" className="card__kicker" {...p.kicker} />
      <T locale={locale} as="p" className="card__desc" {...p.desc} />
    </>
  );
  const metrics = (
    <p className="card__metrics">
      {p.metrics.map((m) => (
        <T key={m.es} locale={locale} {...m} />
      ))}
    </p>
  );
  const media = (
    <>
      {p.video && <ProjectVideo locale={locale} slug={p.video.slug} label={p.video.label} />}
      <p.diagram locale={locale} />
    </>
  );
  const foot = (
    <>
      <Tags locale={locale} tags={p.tags} />
      <TagsNote locale={locale} />
      <Links locale={locale} links={p.links} />
    </>
  );

  return p.wide ? (
    <article className="card card--wide" id={`project-${p.id}`}>
      <div className="card__body">{top}</div>
      <div className="card__side">{media}</div>
      <div className="card__foot">
        {metrics}
        {foot}
      </div>
    </article>
  ) : (
    <article className="card" id={`project-${p.id}`}>
      {top}
      {metrics}
      {media}
      {foot}
    </article>
  );
}

export default function Projects({ locale = "es" }: { locale?: Locale }) {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head reveal">
          <span className="sec-index">§ 04</span>
          <T
            locale={locale}
            as="h2"
            className="sec-title"
            es="Trabajo seleccionado"
            en="Selected work"
            fr="Sélection de projets"
          />
          <T
            locale={locale}
            className="sec-note mono"
            es="// proyectos propios"
            en="// personal projects"
            fr="// projets personnels"
          />
        </div>

        {/* The cards themselves are data: see lib/projects.tsx. */}
        <div className="cards reveal" data-d="1" data-stagger>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} locale={locale} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
