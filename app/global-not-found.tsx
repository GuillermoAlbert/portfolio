import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "@/components/RootDocument";
import NotFoundTitle from "@/components/NotFoundTitle";
import { SITE_URL } from "@/lib/seo";

// Global not-found (→ 404.html in the static export). Enabled via
// `experimental.globalNotFound` in next.config.ts so Next.js does not wrap this
// in a second fallback <html><body> shell when multiple root layouts exist.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "404",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument lang="es">
      <main
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1.25rem",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <NotFoundTitle />
        <p style={{ margin: 0, color: "var(--ink-soft)" }}>
          Esta página no existe. · This page doesn’t exist. · Cette page n’existe pas.
        </p>
        <Link className="cvbtn" href="/">
          Volver al inicio · Back home · Accueil
        </Link>
      </main>
    </RootDocument>
  );
}
