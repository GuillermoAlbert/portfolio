"use client";
import { useEffect } from "react";

// Module-level, not per-mount: React Strict Mode runs the effect twice in dev
// and the greeting would print double.
let consoleGreeted = false;

export default function Interactions() {
  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;

    /* ---------- Legacy ?lang= redirect (no browser-language auto-rewrite) ---------- */
    // Never rewrite "/" from navigator.language: Googlebot renders with en-US
    // and would index the Spanish canonical URL as English. Only honour an
    // explicit legacy ?lang=es|en|fr query parameter by redirecting to its route.
    const urlLang = new URLSearchParams(location.search).get("lang");
    const currentLang = document.documentElement.lang || "es";
    if (urlLang && (urlLang === "es" || urlLang === "en" || urlLang === "fr")) {
      const targetPath = urlLang === "es" ? "/" : `/${urlLang}`;
      if (urlLang !== currentLang || location.search.includes("lang=")) {
        const nextUrl = new URL(location.href);
        nextUrl.searchParams.delete("lang");
        nextUrl.pathname = targetPath;
        location.replace(nextUrl.toString());
        return;
      }
    }

    /* ---------- Project videos: poster first, controls on demand ---------- */
    // The static HTML ships `controls` so the video plays without JS. With JS
    // the poster stands alone (Chrome paints a dark control bar over any paused
    // video with controls) and the controls arrive with the first play, from a
    // click on the poster or on the "Watch" link next to it. That link points
    // at the file, so without JS it opens the video natively instead.
    const videos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video.card__video")
    );
    videos.forEach((v) => {
      const playBtn = v.parentElement?.querySelector<HTMLAnchorElement>("[data-video-play]");
      const start = () => {
        v.controls = true;
        if (playBtn) playBtn.hidden = true;
        v.focus({ preventScroll: true });
        v.play().catch(() => {});
      };
      v.controls = false;
      v.addEventListener("click", () => { if (!v.controls) start(); }, { signal });
      playBtn?.addEventListener("click", (e) => { e.preventDefault(); start(); }, { signal });
    });

    /* ---------- Theme toggle ---------- */
    const themeBtn = document.querySelector("[data-theme-toggle]");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function setTheme(theme: string) {
      document.documentElement.setAttribute("data-theme", theme);
      metaTheme?.setAttribute("content", theme === "dark" ? "#0d1a31" : "#ffffff");
      themeBtn?.setAttribute("aria-pressed", String(theme === "dark"));
      try { localStorage.setItem("ga-theme", theme); } catch {}
    }

    let savedTheme: string | null = null;
    try { savedTheme = localStorage.getItem("ga-theme"); } catch {}
    if (!savedTheme) {
      savedTheme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    setTheme(savedTheme);

    // .is-swapping arms the icon-swap animation in CSS (see .themetoggle) so
    // the sun/moon only rotates in on a click, never on page load. Rapid
    // clicks reuse one timer — an expiring old timer must not strip the class
    // out from under a newer flip's animation.
    let swapTimer: number | undefined;
    themeBtn?.addEventListener(
      "click",
      () => {
        // Inside the callback: armed any earlier, the outgoing page would be
        // photographed with its icon already at scale 0, and two quick clicks
        // would both read the same theme.
        sweepTheme(() => {
          const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
          themeBtn.classList.add("is-swapping");
          window.clearTimeout(swapTimer);
          swapTimer = window.setTimeout(() => themeBtn.classList.remove("is-swapping"), 600);
          setTheme(next);
        });
      },
      { signal }
    );

    // The flip is drawn, not cross-faded: a plotter head crosses the screen and
    // leaves the other theme behind it (CSS in globals.css, "THEME SWEEP"). The
    // browser does the work through a view transition; where that doesn't exist,
    // or motion is reduced, the theme just changes.
    let sweep: ViewTransition | undefined;
    function sweepTheme(apply: () => void) {
      const root = document.documentElement;
      if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        apply();
        return;
      }
      document.querySelector(".sweep")?.remove();
      const head = document.createElement("div");
      head.className = "sweep";
      document.body.append(head);
      root.classList.add("theme-sweep");
      const mine = document.startViewTransition(apply);
      sweep = mine;
      // A second click mid-way skips the first sweep; only the last one cleans up.
      mine.finished.finally(() => {
        if (sweep !== mine) return;
        head.remove();
        root.classList.remove("theme-sweep");
      });
    }

    /* ---------- Stack: from claim to evidence ---------- */
    // Pressing a tag shows where it was used and lights the same tag on the
    // project cards, so it is still marked when a link takes the reader there.
    const evidence = document.querySelector<HTMLElement>("[data-evidence]");
    const evTags = Array.from(document.querySelectorAll<HTMLButtonElement>("button[data-ev]"));
    const cardTags = Array.from(document.querySelectorAll<HTMLElement>(".cards .tag"));

    const trace = (btn: HTMLButtonElement | null) => {
      if (!evidence) return;
      const name = btn?.textContent?.trim() ?? "";
      const at = new Map((btn?.dataset.ev ?? "").split(";").map((e) => e.split("=") as [string, string]));
      const re = btn && new RegExp(btn.dataset.evMatch ?? name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      evTags.forEach((t) => t.setAttribute("aria-pressed", String(t === btn)));
      cardTags.forEach((t) => t.classList.toggle("is-lit", !!re && re.test(t.textContent ?? "")));
      // Off and on again around a reflow, so changing tag redraws the trace.
      evidence.classList.remove("is-on");
      if (!btn) return;
      evidence.querySelector("[data-evidence-name]")!.textContent = name;
      let i = 0;
      evidence.querySelectorAll<HTMLElement>("[data-place]").forEach((li) => {
        const note = at.get(li.dataset.place!);
        li.hidden = note === undefined;
        if (li.hidden) return;
        li.style.setProperty("--i", String(i++));
        li.querySelector(".evidence__note")!.textContent = note!;
      });
      void evidence.offsetWidth;
      evidence.classList.add("is-on");
      // On a phone the panel sticks to the bottom and may land on the very tag
      // that opened it: lift the page just enough to keep both in view.
      const covered = btn.getBoundingClientRect().bottom + 12 - evidence.getBoundingClientRect().top;
      if (covered > 0) window.scrollBy({ top: covered });
    };
    if (evidence) evidence.dataset.ready = "";
    evTags.forEach((t) =>
      t.addEventListener("click", () => trace(t.getAttribute("aria-pressed") === "true" ? null : t), { signal })
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && evidence?.classList.contains("is-on")) trace(null);
    }, { signal });

    /* ---------- Console greeting ---------- */
    // For the visitor who opens DevTools — the same terminal metaphor as the
    // spec card. Facts only: name, links, and the working method as a comment.
    if (!consoleGreeted) {
      consoleGreeted = true;
      const mono = "font-family:'JetBrains Mono',ui-monospace,monospace;";
      const email = currentLang === "es" ? "hola@guillermoalbert.dev" : "contact@guillermoalbert.dev";
      console.log(
        "%c~ $ whoami\n%cGuillermo Albert · full stack developer\n\n" +
          `%c~ $ cat contact\n%cgithub.com/GuillermoAlbert\n${email}\n\n` +
          `%c~ $ %ccurl -L guillermoalbert.dev${currentLang === "es" ? "" : `/${currentLang}`}/cv\n\n` +
          "%c~ $ %c# ¿curioseando el código? github.com/GuillermoAlbert/portfolio",
        mono + "color:#4d8ed6;font-weight:700;",
        mono,
        mono + "color:#4d8ed6;font-weight:700;",
        mono,
        mono + "color:#4d8ed6;font-weight:700;",
        mono,
        mono + "color:#4d8ed6;font-weight:700;",
        mono + "color:#8a94a6;font-style:italic;"
      );
    }

    /* ---------- Scroll reveal ---------- */
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll(".reveal"));

    // Index direct children of [data-stagger] containers so the CSS cascade
    // (animation-delay: var(--i) * 60ms) knows each item's position.
    document.querySelectorAll<HTMLElement>(".reveal[data-stagger]").forEach((c) => {
      Array.from(c.children).forEach((child, i) =>
        (child as HTMLElement).style.setProperty("--i", String(i))
      );
    });

    const checkReveals = () => {
      const trigger = window.innerHeight * 0.9;
      for (let i = reveals.length - 1; i >= 0; i--) {
        if (reveals[i].getBoundingClientRect().top < trigger) {
          reveals[i].classList.add("is-in");
          reveals.splice(i, 1);
        }
      }
    };

    if (!reduce) {
      requestAnimationFrame(() => {
        if (signal.aborted) return;
        requestAnimationFrame(() => {
          if (signal.aborted) return;
          document.documentElement.classList.add("reveal-armed");
          checkReveals();
          window.addEventListener("scroll", checkReveals, { passive: true, signal });
          window.addEventListener("resize", checkReveals, { signal });
        });
      });
    }

    /* ---------- Sketches on touch: run once ---------- */
    // The project sketches only run while their card is hovered, so a phone
    // never saw them move. There, each one runs once when it comes into view
    // (an entrance, motion layer 2) and rests for good.
    if (!reduce && window.matchMedia("(hover: none)").matches) {
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("diag-live");
          seen.unobserve(e.target);
        });
      }, { threshold: 0.6 });
      document.querySelectorAll(".cards .card__diagram").forEach((d) => seen.observe(d));
      signal.addEventListener("abort", () => seen.disconnect());
    }

    /* ---------- Mobile section menu ---------- */
    const navToggle = document.querySelector<HTMLButtonElement>(".navtoggle");
    const navSections = document.getElementById("nav-sections");

    const closeNav = (returnFocus = false) => {
      const wasOpen = navSections?.classList.contains("is-open");
      navSections?.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
      if (returnFocus && wasOpen) navToggle?.focus();
    };
    const toggleNav = () => {
      const open = navSections?.classList.toggle("is-open");
      navToggle?.setAttribute("aria-expanded", String(!!open));
    };
    const onNavKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeNav(true);
    };
    // This menu only exists on phones, which have no Escape key — without an
    // outside tap it had no dismissal at all. Boundary is `.nav`, not the
    // panel, so the toggle button's own tap isn't closed-then-reopened.
    const onOutsidePointer = (e: PointerEvent) => {
      if (!navSections?.classList.contains("is-open")) return;
      const t = e.target;
      if (t instanceof Element && t.closest(".nav")) return;
      closeNav();
    };

    navToggle?.addEventListener("click", toggleNav, { signal });
    navSections?.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => closeNav(), { signal })
    );
    document.addEventListener("keydown", onNavKey, { signal });
    document.addEventListener("pointerdown", onOutsidePointer, { signal });

    /* ---------- Scroll progress ---------- */
    const progressBar = document.querySelector(".topbar__progress") as HTMLElement | null;
    const updateProgress = () => {
      if (!progressBar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      progressBar.style.transform = `scaleX(${max > 0 ? doc.scrollTop / max : 0})`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true, signal });
    window.addEventListener("resize", updateProgress, { signal });

    /* ---------- Active nav section ---------- */
    const sections = (["about", "experience", "stack", "work", "publications", "contact"] as const)
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const navLinks: Record<string, Element> = {};
    document.querySelectorAll(".nav__sections a.navlink").forEach((a) => {
      const href = a.getAttribute("href");
      if (href) navLinks[href.slice(1)] = a;
    });

    const updateActive = () => {
      const mark = window.innerHeight * 0.4;
      let current: string | null = null;
      sections.forEach((s) => { if (s.getBoundingClientRect().top <= mark) current = s.id; });
      // On tall viewports, #contact + footer can be shorter than 60% of the
      // screen height, so #contact never reaches the 40% line. Treat the bottom
      // of the document as active for the last section.
      if (
        sections.length > 0 &&
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      ) {
        current = sections[sections.length - 1].id;
      }
      Object.keys(navLinks).forEach((k) => {
        const active = k === current;
        navLinks[k].classList.toggle("is-active", active);
        if (active) navLinks[k].setAttribute("aria-current", "location");
        else navLinks[k].removeAttribute("aria-current");
      });
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true, signal });
    window.addEventListener("resize", updateActive, { signal });

    return () => {
      window.clearTimeout(swapTimer);
      ac.abort();
    };
  }, []);

  return null;
}
