import { T, type Locale } from "@/lib/i18n";

export default function About({ locale = "es" }: { locale?: Locale }) {
  return (
    <section className="section section--sand" id="about">
      <div className="container">
        <div className="section-head reveal" data-num="01">
          <span className="sec-index">§ 01</span>
          <T
            locale={locale}
            as="h2"
            className="sec-title"
            es="Sobre mí"
            en="About"
            fr="À propos"
          />
          <T
            locale={locale}
            className="sec-note mono"
            es="// biología → dev"
            en="// biology → dev"
            fr="// biologie → dev"
          />
        </div>

        <div className="about__grid">
          <div className="reveal">
            <T
              locale={locale}
              as="p"
              className="about__quote"
              es={'Del laboratorio me traje una costumbre que en backend vale igual: <span class="accent">medir y comprobar antes de dar nada por bueno.</span>'}
              en={'Research left me with a habit that holds up just as well in backend work: <span class="accent">measure and verify before calling anything done.</span>'}
              fr={'Du laboratoire j\'ai gardé un réflexe qui vaut tout autant en backend : <span class="accent">mesurer et vérifier avant de rien valider.</span>'}
            />
            <div className="about__body">
              <T
                locale={locale}
                as="p"
                es="En ciencia, un resultado que no sabes reproducir no sirve. En software pasa lo mismo: cuando algo falla o funciona, quiero ver el log que lo explica o el test que lo demuestra."
                en="In science, a result you can't reproduce isn't worth much. Software is no different: whether something breaks or works, I want the log that explains it or the test that proves it."
                fr="En sciences, un résultat non reproductible ne vaut rien. En logiciel, c'est pareil : qu'une chose casse ou fonctionne, je veux le log qui l'explique ou le test qui le prouve."
              />
              <T
                locale={locale}
                as="p"
                es="Soy <strong>backend-first</strong>. En frontend me defiendo con Angular, pero donde más aporto es detrás: en cómo se modelan los datos, en la lógica de negocio y en cómo aguanta el sistema cuando crece la carga."
                en="I'm <strong>backend-first</strong>. I can hold my own on the frontend with Angular, but I add the most value behind it: data modelling, business logic, and keeping systems solid under real load."
                fr="Je suis <strong>backend-first</strong>. Je me débrouille en frontend avec Angular, mais c'est derrière que j'apporte le plus : modélisation des données, logique métier et tenue en charge."
              />
              <T
                locale={locale}
                as="p"
                es="Uso herramientas de IA agéntica (Claude Code, MCP) en el día a día, partiendo siempre de una especificación mía con los casos límite bien definidos. Todo lo que sale pasa los mismos controles que el código escrito a mano: tests, revisión y monitorización."
                en="I use agentic AI tools (Claude Code, MCP) in my daily workflow, always starting from my own spec with edge cases spelled out. Everything it produces goes through the same checks as hand-written code: tests, code review and monitoring."
                fr="J'utilise des outils d'IA agentique (Claude Code, MCP) au quotidien, en partant toujours de ma propre spec avec les cas limites posés. Ce qui en sort passe les mêmes contrôles que le code écrit à la main : tests, revue et supervision."
              />
            </div>
          </div>

          <aside
            className="facts reveal"
            data-d="1"
            data-stagger
            aria-label={locale === "en" ? "Facts" : locale === "fr" ? "Repères" : "Datos"}
          >
            {/* Deliberately a summary, and deliberately redundant. Four of these
                rows say something the page says again later — FOCUS and LANGS
                also sit in the hero spec card, EXPERIENCE opens §02, RESEARCH
                lists what §05 lists — and that is the point: it lets someone who
                will not read three paragraphs leave with the whole picture in
                one glance. Judged as prose it is repetition; judged as an index
                it is the job. Two things it does NOT repeat: the two masters
                (the Teacher Training one appears nowhere else on the site) and
                the Scholar link, which makes §05 checkable in one click and sits
                next to the claim it backs. RESEARCH states the count and lets
                the three venues in the sub do the qualifying — never "3
                revisadas por pares" (only Ibis is a journal) and never "con
                DOI" (Iberomyrmex has none, it is a direct PDF). */}
            <div className="facts__row">
              <span className="facts__k">EDUCATION</span>
              <T
                locale={locale}
                className="facts__v"
                es={'Grado en Biología (UA) · DAW<span class="sub">Máster en Profesorado · Máster en Biodiversidad (Univ. de València)</span>'}
                en={'BSc Biology (UA) · Web App Dev (DAW)<span class="sub">MSc in Teacher Training · MSc in Biodiversity (Univ. of Valencia)</span>'}
                fr={'Licence de Biologie (UA) · DAW<span class="sub">Master en enseignement · Master en Biodiversité (Univ. de Valence)</span>'}
              />
            </div>
            <div className="facts__row">
              <span className="facts__k">RESEARCH</span>
              <T
                locale={locale}
                className="facts__v"
                es={'3 publicaciones<span class="sub">Ibis 2022 · INTED2022 · Iberomyrmex 2015</span>'}
                en={'3 publications<span class="sub">Ibis 2022 · INTED2022 · Iberomyrmex 2015</span>'}
                fr={'3 publications<span class="sub">Ibis 2022 · INTED2022 · Iberomyrmex 2015</span>'}
              />
            </div>
            <div className="facts__row">
              <span className="facts__k">SCHOLAR</span>
              <span className="facts__v">
                <a
                  className="linkmono"
                  href="https://scholar.google.com/citations?user=Xo9Er0sAAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Scholar <span className="arr" aria-hidden="true">↗</span>
                </a>
              </span>
            </div>
            <div className="facts__row">
              <span className="facts__k">EXPERIENCE</span>
              <T
                locale={locale}
                className="facts__v"
                es={'Full Stack Developer @ CGI<span class="sub">Sector bancario · Francia</span>'}
                en={'Full Stack Developer @ CGI<span class="sub">Banking sector · France</span>'}
                fr={'Full Stack Developer @ CGI<span class="sub">Secteur bancaire · France</span>'}
              />
            </div>
            <div className="facts__row">
              <span className="facts__k">LANGS</span>
              <T
                locale={locale}
                className="facts__v"
                es="ES nativo · FR bilingüe · EN C1"
                en="ES native · FR bilingual · EN C1"
                fr="ES natif · FR bilingue · EN C1"
              />
            </div>
            <div className="facts__row">
              <span className="facts__k">FOCUS</span>
              <T
                locale={locale}
                className="facts__v"
                es="Backend &amp; arquitectura"
                en="Backend &amp; architecture"
                fr="Backend &amp; architecture"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
