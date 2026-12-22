import { Hanken_Grotesk, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
import Interactions from "@/components/Interactions";
import { SITE_URL } from "@/lib/seo";
import { contactEmail, LOCALE_PATHS, type Locale } from "@/lib/i18n";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--jb-mono",
  display: "swap",
});

// Display face for the big moments only (hero name, section titles, card
// titles, quote, contact email). Body stays Hanken; labels stay JetBrains.
const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "700"],
});

const PERSON_DESCRIPTION: Record<Locale, string> = {
  es: "Desarrollador Full Stack (backend-first) especializado en Java, Spring Boot, Angular y PostgreSQL. Graduado en Biología por la Universidad de Alicante con 3 publicaciones, una de ellas en revista revisada por pares. Actualmente en CGI, desarrollando con Java y Angular para el sector bancario. Residente en Daroca, Zaragoza.",
  en: "Backend-first Full Stack Developer specializing in Java, Spring Boot, Angular and PostgreSQL. Biology graduate (University of Alicante) with 3 publications, including one in a peer-reviewed journal. Currently at CGI building Java and Angular software for the banking sector. Based in Daroca, Zaragoza, Spain.",
  fr: "Développeur Full Stack (backend-first) spécialisé en Java, Spring Boot, Angular et PostgreSQL. Diplômé en biologie (Université d'Alicante) avec 3 publications, dont une dans une revue à comité de lecture. Actuellement chez CGI en Java et Angular pour le secteur bancaire. Basé à Daroca, Saragosse, Espagne.",
};

// Structured data (schema.org ProfilePage + Person) localized per route for
// SEO E-E-A-T and AI/LLM attribution. All facts here are shown on the site.
function buildStructuredData(lang: Locale) {
  const path = LOCALE_PATHS[lang];
  const pageUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        inLanguage: lang,
        dateModified: "2026-12-22",
        mainEntity: { "@id": `${SITE_URL}#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}#person`,
        name: "Guillermo Albert García",
        url: SITE_URL,
        jobTitle: "Backend-first Full Stack Developer",
        email: contactEmail(lang),
        description: PERSON_DESCRIPTION[lang],
        worksFor: { "@type": "Organization", name: "CGI" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Daroca",
          addressRegion: "Zaragoza",
          addressCountry: "ES",
        },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Universidad de Alicante" },
          { "@type": "CollegeOrUniversity", name: "Universitat de València" },
        ],
        knowsLanguage: ["es", "fr", "en"],
        knowsAbout: [
          "Java",
          "Spring Boot",
          "Angular",
          "PostgreSQL",
          "Docker",
          "FastAPI",
          "Liquibase",
          "REST APIs",
          "ETL",
          "LLM",
          "AI Agents",
          "Proxmox",
          "Cloudflare Workers",
        ],
        sameAs: [
          "https://github.com/GuillermoAlbert",
          "https://www.linkedin.com/in/guillermo-albert-garcia",
          // No hl= parameter: hardcoding hl=fr forced a French UI on every visitor.
          "https://scholar.google.com/citations?user=Xo9Er0sAAAAJ",
        ],
      },
    ],
  };
}

// Shared document shell rendered by every per-locale root layout. Each language
// route (/, /en, /fr) lives in its own route group with its own root layout, so
// the static HTML carries the correct `lang` at build time — crawlers that don't
// run JS read the right language on every page.
export default function RootDocument({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
      data-theme="light"
      className={`${sans.variable} ${mono.variable} ${displayFont.variable}`}
      suppressHydrationWarning
    >
      {/* App Router renders <head> directly here (next/head is Pages-Router only). */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#ffffff" />
        {/* Resolve the theme before React hydrates so there's no dark-mode flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ga-theme');if(!t)t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData(lang)) }}
        />
      </head>
      {/* The skip link, Topbar and Footer live in Sections (per-route) so their
          static HTML is generated in each route's language. */}
      <body data-lang={lang} suppressHydrationWarning>
        {children}
        <Interactions />
        {/* Cloudflare Web Analytics — cookieless. Only renders when the token is
            set (NEXT_PUBLIC_CF_BEACON_TOKEN in the build/deploy env), so nothing
            is hardcoded. Token: Cloudflare dashboard → Web Analytics. */}
        {process.env.NEXT_PUBLIC_CF_BEACON_TOKEN && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={`{"token":"${process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}"}`}
          />
        )}
      </body>
    </html>
  );
}
