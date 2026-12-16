import { T, type Locale } from "@/lib/i18n";

// Full-bleed proof strip sitting on the dark island between §03 Stack and
// §04 Work. Breaks the six-section rhythm with verifiable figures drawn
// directly from the rest of the page — concrete evidence instead of a slogan.
export default function Statement({ locale = "es" }: { locale?: Locale }) {
  return (
    <section
      className="band island"
      aria-label={
        locale === "en" ? "Key figures" : locale === "fr" ? "Chiffres clés" : "En números"
      }
    >
      <div className="container reveal">
        <T
          locale={locale}
          as="h2"
          className="band__k mono"
          es="// en números"
          en="// in numbers"
          fr="// en chiffres"
        />
        <dl className="proof reveal" data-stagger>
          <div className="proof__item">
            <dt className="proof__val">2+</dt>
            <T
              locale={locale}
              as="dd"
              className="proof__label"
              es={'años en producción<span class="proof__sub">Banca y sector público · Francia</span>'}
              en={'years in production<span class="proof__sub">Banking &amp; public sector · France</span>'}
              fr={'ans en production<span class="proof__sub">Banque et secteur public · France</span>'}
            />
          </div>
          <div className="proof__item">
            <T
              locale={locale}
              as="dt"
              className="proof__val"
              es="8.000+"
              en="8,000+"
              fr="8&nbsp;000+"
            />
            <T
              locale={locale}
              as="dd"
              className="proof__label"
              es={'tests automáticos<span class="proof__sub">Asistente IA en una PYME real</span>'}
              en={'automated tests<span class="proof__sub">AI assistant in a real SME</span>'}
              fr={'tests automatisés<span class="proof__sub">Assistant IA pour une vraie PME</span>'}
            />
          </div>
          <div className="proof__item">
            <dt className="proof__val">3</dt>
            <T
              locale={locale}
              as="dd"
              className="proof__label"
              es={'publicaciones<span class="proof__sub">Ibis 2022 · INTED · Iberomyrmex</span>'}
              en={'publications<span class="proof__sub">Ibis 2022 · INTED · Iberomyrmex</span>'}
              fr={'publications<span class="proof__sub">Ibis 2022 · INTED · Iberomyrmex</span>'}
            />
          </div>
          <div className="proof__item">
            <dt className="proof__val proof__val--lang">ES · FR · EN</dt>
            <T
              locale={locale}
              as="dd"
              className="proof__label"
              es={'trilingüe<span class="proof__sub">Nativo · Bilingüe · C1</span>'}
              en={'trilingual<span class="proof__sub">Native · Bilingual · C1</span>'}
              fr={'trilingue<span class="proof__sub">Natif · Bilingue · C1</span>'}
            />
          </div>
        </dl>
      </div>
    </section>
  );
}
