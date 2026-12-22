# guillermoalbert.dev

Portfolio personal de Guillermo Albert García, desarrollador full stack. Sitio estático, trilingüe (español, inglés y francés) y con modo oscuro, desplegado en [guillermoalbert.dev](https://guillermoalbert.dev).

## Stack

- **Next.js 16** (App Router) con `output: "export"`: el build genera HTML estático en `/out`, sin runtime de Node en producción.
- **React 19** y **TypeScript** en modo estricto.
- **Tailwind CSS 4** más un sistema visual propio en `app/globals.css` (tokens, componentes, animaciones, modo oscuro e impresión).

## Decisiones técnicas

### Trilingüe sin framework de i18n

No usa el i18n de Next ni ninguna librería. Hay tres rutas estáticas (`/`, `/en`, `/fr`), cada una en su propio route group con su propio root layout, de modo que el HTML estático de cada ruta ya lleva el atributo `lang` correcto para crawlers que no ejecutan JavaScript.

Cada texto se escribe una vez, en los tres idiomas, con el componente `T` (`lib/i18n.tsx`), y cada ruta pinta solo el suyo: el HTML de cada página lleva un único idioma, con su `<title>`, metadatos, JSON-LD y tarjeta social a juego. El selector de idioma es un enlace a la ruta de ese idioma; no hay intercambio de textos en el navegador.

### Server components casi en todo

Solo tres ficheros llevan `"use client"`: `Interactions.tsx` y los dos efectos de máquina de escribir (`Hero.tsx`, `NotFoundTitle.tsx`). El resto, incluida la topbar con sus botones de tema e idioma, es servidor: los controles se renderizan como marcado inerte y `Interactions.tsx` los localiza por selector y los activa desde un único `useEffect`.

### Tema oscuro sin flash

El tema vive en un atributo `data-theme` en `<html>`. Un script inline en `RootDocument.tsx` lee `localStorage` (o la preferencia del sistema) antes de que React hidrate, así la página nunca parpadea con el tema equivocado.

### SEO y metadatos

Metadatos por idioma en `lib/seo.ts`, con hreflang recíproco entre las tres rutas, sitemap, robots, JSON-LD de tipo Person y un `llms.txt`. El currículum también existe en texto plano para la terminal: `curl -L guillermoalbert.dev/cv` (y `/en/cv`, `/fr/cv`), generado en build desde `lib/cv-text.ts`; `serve` no lee `public/_redirects`, así que en local se prueba con `wrangler dev`. La tarjeta social (Open Graph) se genera en build con `opengraph-image.tsx`.

### Tipografía

Cuatro voces con papeles cerrados: Hanken Grotesk para el cuerpo, Space Grotesk para momentos de display, JetBrains Mono para etiquetas y código (las tres vía `next/font/google`), y Departure Mono (píxel, self-hosted en `components/fonts/`) reservada para dos artefactos de terminal: el título del 404 y la imagen social.

## Estructura

```
app/            Rutas: un route group por idioma, cada uno con su root layout
  (es)/ (en)/ (fr)/
  globals.css   Todo el sistema visual
components/     Un componente por sección de la página, más el shell compartido
lib/            i18n (componente T), SEO (metadatos por idioma) y projects.tsx: los
                proyectos de «Trabajo seleccionado» como datos, que Projects.tsx pinta
                con una sola plantilla (añadir un proyecto es añadir una entrada)
public/cv/      Los tres CV descargables desde el sitio
public/video/   Vídeos de los proyectos con vídeo, uno por idioma, con su póster
worker/         Worker que sirve /video/* por trozos (byte ranges) para Safari
```

## Desarrollo

```bash
npm run dev     # servidor de desarrollo en http://localhost:3000
npm run build   # export estático a /out
npm start       # sirve /out en local (requiere build previo)
npm run lint    # ESLint
npx wrangler dev  # sirve /out con el Worker, como en Cloudflare, en http://localhost:8787 (requiere build previo)
```

## Deploy

Cada push a `main` dispara un workflow de GitHub Actions que hace el build y publica `/out` como assets estáticos en Cloudflare Workers, con dominio propio y página 404 real (`wrangler.toml`).

Las demos de los proyectos no viven aquí: cada una es un Worker aparte en su subdominio, publicado desde el repo de su proyecto (la de Argenta, `argenta.guillermoalbert.dev`, desde el repo de Argenta). La web solo enlaza a ellas.

Los assets estáticos de Workers responden siempre con el fichero entero, y Safari (Mac e iPhone) no reproduce vídeo si el servidor no sirve trozos (`206 Partial Content`). Por eso `/video/*`, y solo esa ruta (`run_worker_first`), pasa por `worker/videos.js`, que atiende la cabecera `Range`. Todo lo demás sale directo de los assets.

Los vídeos (1080p, con sonido al pulsar «Ver el vídeo»; nunca se reproducen solos) se generan fuera de este repo, cada uno en el repo de su proyecto: el del asistente es una composición HyperFrames (`marketing/video-portfolio/`, con su README y `traduccion/LEEME.md`) y el de Argenta, un render de su demo. Aquí solo se guardan el MP4 final y el póster WebP.
