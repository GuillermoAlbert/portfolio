# Demo de Argenta — argenta.guillermoalbert.dev

Demo navegable de Argenta (proyecto 02 de la web). Es el frontend de la app
compilado en modo demo (`npm run build:demo` en el repo de Argenta, rama
`feat/portfolio-demo`): un adaptador de la API responde en el navegador con los
datos de un hogar inventado y guarda los cambios en `localStorage`. No hay
backend detrás ni datos reales.

## Qué hay aquí

- `dist/`: el build tal cual sale del repo de Argenta. **No se edita a mano.**
  Lleva su `_headers`; no lleva `_redirects` (ver `wrangler.toml`).
- `wrangler.toml`: un Worker propio, solo de ficheros estáticos, en el
  subdominio.

Se despliega solo, con el mismo flujo de GitHub que la web
(`.github/workflows/deploy-to-workers.yml`), en cada push a `main`.

## Actualizar la demo

1. En el repo de Argenta: `npm run build:demo` (sale en `frontend/dist-demo/`).
2. Sustituir el contenido de `dist/` por el nuevo build (borrar el viejo
   entero, para que no queden ficheros huérfanos de `assets/`).
3. Antes de subir, comprobar que no se cuela nada real:
   ```bash
   grep -rhoE 'https?://[a-zA-Z0-9.-]+' demos/argenta/dist | sort -u
   grep -rhoE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' demos/argenta/dist | sort -u
   ```
   Solo deben salir dominios de librerías, `guillermoalbert.dev` y correos
   `@hogar.example`. Ni el dominio ni la IP del servidor de producción.
4. Commit (`demo: …`) y push a `main`.
