import Topbar from "@/components/Topbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Statement from "@/components/Statement";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { MarkSprite } from "@/components/ToolMark";
import { T, type Locale } from "@/lib/i18n";

// The full page, shared by the language routes (/, /en, /fr). Each route passes
// its locale so the static HTML is generated in the right language at build time.
export default function Sections({ locale = "es" }: { locale?: Locale }) {
  return (
    <>
      <T
        locale={locale}
        as="a"
        className="skip"
        href="#top"
        es="Saltar al contenido"
        en="Skip to content"
        fr="Aller au contenu"
      />
      <MarkSprite />
      <Topbar locale={locale} />
      <main id="top" tabIndex={-1}>
        <Hero locale={locale} />
        <About locale={locale} />
        <Experience locale={locale} />
        <Stack locale={locale} />
        {/* Not a numbered section — a divider that breaks the six-section
            rhythm and carries the thesis. See components/Statement.tsx. */}
        <Statement locale={locale} />
        <Projects locale={locale} />
        <Publications locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
