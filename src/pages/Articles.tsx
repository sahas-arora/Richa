import "../sass/pages/articles-page.scss";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Reveal, EASE } from "../components/motion/Reveal";
import { articles } from "../data/articles";

import heroImg from "../assets/images/articles/v2/articles-hero-tiffany-tsavorites.webp";
import featDiamonds from "../assets/images/articles/v2/feature-diamonds.webp";
import featGemstones from "../assets/images/articles/v2/feature-gemstones.webp";
import featJewellery from "../assets/images/articles/v2/feature-jewellery-emerald-setting.webp";
import featBook from "../assets/images/articles/v2/feature-no-stone-unturned.webp";
import featWatches from "../assets/images/articles/v2/feature-watches-piaget-opal.webp";

// Articles page (upgrade). Matches _handoff/wireframes/Articles*.dc.html
// Content and links come from src/data/articles.ts (unchanged source of truth).

// 4:3 thumbnails cut from each article's own image, keyed by article id.
const thumbFiles = import.meta.glob("../assets/images/articles/v2/thumbs/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const thumbs: Record<string, string> = {};
Object.entries(thumbFiles).forEach(([path, url]) => {
  const id = path.split("/").pop()!.replace(".webp", "");
  thumbs[id] = url;
});

const FEATURE_IMG: Record<string, string> = {
  Diamonds: featDiamonds,
  Gemstones: featGemstones,
  Jewellery: featJewellery,
  "No Stone Unturned": featBook,
  Watches: featWatches,
};

type Article = {
  id: string;
  publisher: string;
  label: string;
  text?: string;
  link: string;
  img: string;
};

const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

// Every article opens the publisher's page (or the PDF) in a new tab, as before.
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const sections = articles.map((c) => {
  const list = c.articles as Article[];
  return {
    name: c.name,
    id: slug(c.name),
    feature: list[0],
    cards: list.slice(1, 4),
    rest: list.slice(4),
    count: list.length,
  };
});

// The ten most frequent publications, for the moving strip.
const publications = (() => {
  const count: Record<string, number> = {};
  sections.forEach((s) =>
    [s.feature, ...s.cards, ...s.rest].forEach((a) => {
      count[a.publisher] = (count[a.publisher] || 0) + 1;
    })
  );
  return Object.keys(count)
    .sort((a, b) => count[b] - count[a])
    .slice(0, 10);
})();

const Thumb = ({ a }: { a: Article }) => (
  <div className="ar-img ar-img--thumb">
    <img src={thumbs[a.id] || a.img} alt="" loading="lazy" decoding="async" />
  </div>
);

export const Articles = (): JSX.Element => {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const { hash } = useLocation();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));

  // Scroll to a section, leaving room for the header when it will be showing.
  const goTo = useCallback(
    (id: string, smooth = true) => {
      const el = sectionRefs.current[id];
      if (!el) return;
      lenis?.resize(); // page height may have just changed (new page, images)
      const top = el.getBoundingClientRect().top + window.scrollY;
      const goingUp = top < window.scrollY;
      const navH = (document.querySelector(".snav") as HTMLElement | null)?.offsetHeight ?? 0;
      const target = top - (goingUp ? navH + 16 : 24);
      if (lenis) lenis.scrollTo(target, { immediate: !smooth || !!reduce, duration: 1.4 });
      else window.scrollTo({ top: target, behavior: smooth && !reduce ? "smooth" : "auto" });
    },
    [lenis, reduce]
  );

  // Links like /articles#gemstones (from the menu) land on that section.
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const t = window.setTimeout(() => goTo(id), 250);
    return () => window.clearTimeout(t);
  }, [hash, goTo]);

  const onChip = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    goTo(id);
  };

  const toggle = (id: string) => {
    setOpen((prev) => {
      const closing = !!prev[id];
      // When closing a long list, bring the section heading back into view.
      if (closing) window.setTimeout(() => goTo(id), 50);
      return { ...prev, [id]: !closing };
    });
  };

  const tickerItems = useMemo(
    () => [0, 1].flatMap((r) => publications.flatMap((p) => [`${r}-${p}`, `${r}-${p}-sep`])),
    []
  );

  return (
    <main className="ar">
      {/* HERO */}
      <section className="ar-hero">
        <motion.div className="ar-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="ar-hero__shade" />
        </motion.div>

        <motion.h1
          className="ar-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          ARTICLES
        </motion.h1>

        <motion.nav
          aria-label="Article sections"
          className="ar-chips"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
        >
          {sections.map((s) => (
            <a
              key={s.id}
              className="ar-chip"
              href={`#${s.id}`}
              onClick={(e) => onChip(e, s.id)}
            >
              {s.name.toUpperCase()}
              <span className="ar-chip__n">{s.count}</span>
            </a>
          ))}
        </motion.nav>
      </section>

      {/* PUBLICATIONS STRIP */}
      <section className="ar-pubs" aria-label="Publications">
        <span className="ar-label ar-pubs__label">PUBLICATIONS</span>
        <div className="ar-pubs__band">
          <div className="ar-pubs__track" aria-hidden="true">
            {tickerItems.map((k) =>
              k.endsWith("-sep") ? (
                <span key={k} className="ar-pubs__sep">✦</span>
              ) : (
                <span key={k}>{k.slice(2)}</span>
              )
            )}
          </div>
          <p className="ar-sr">{publications.join(", ")}</p>
        </div>
      </section>

      {/* SECTIONS */}
      {sections.map((s) => {
        const isOpen = !!open[s.id];
        const f = s.feature;
        return (
          <section
            key={s.id}
            id={s.id}
            className="ar-sec"
            ref={(el) => (sectionRefs.current[s.id] = el)}
          >
            <Reveal className="ar-sec__head">
              <h2 className="ar-sec__title">{s.name.toUpperCase()}</h2>
              <span className="ar-outline ar-sec__n" aria-label={`${s.count} articles`}>
                {s.count}
              </span>
            </Reveal>

            <Reveal>
              <a className="ar-feat" href={f.link} {...ext}>
                <div className="ar-img ar-feat__img">
                  <img src={FEATURE_IMG[s.name] || f.img} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="ar-feat__body">
                  <span className="ar-label">{f.publisher.toUpperCase()}</span>
                  <span className="ar-feat__title ar-ttl">{f.label}</span>
                  {f.text ? <span className="ar-feat__text">{f.text}</span> : null}
                  <span className="ar-feat__more">
                    READ MORE <span className="ar-feat__line" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>

            {s.cards.length > 0 && (
              <div className="ar-grid">
                {s.cards.map((a, i) => (
                  <Reveal key={a.id} delay={i * 0.1} distance={28} className="ar-grid__cell">
                    <a className="ar-card" href={a.link} {...ext}>
                      <Thumb a={a} />
                      <span className="ar-card__pub">{a.publisher.toUpperCase()}</span>
                      <span className="ar-card__title ar-ttl">{a.label}</span>
                      {a.text ? <span className="ar-card__text">{a.text}</span> : null}
                      <span className="ar-card__more">READ MORE →</span>
                    </a>
                  </Reveal>
                ))}

                {s.rest.length > 0 && (
                  <Reveal delay={0.3} distance={28} className="ar-grid__cell ar-grid__cell--tog">
                    <button
                      type="button"
                      className="ar-tog"
                      aria-expanded={isOpen}
                      aria-controls={`${s.id}-more`}
                      onClick={() => toggle(s.id)}
                    >
                      <span className="ar-outline ar-tog__n">
                        <span className="ar-tog__plus">+</span>
                        {s.rest.length}
                      </span>
                      <span className="ar-tog__label">MORE IN {s.name.toUpperCase()}</span>
                      <span className="ar-tog__action">{isOpen ? "SHOW LESS" : "VIEW ALL"}</span>
                    </button>
                  </Reveal>
                )}
              </div>
            )}

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${s.id}-more`}
                  className="ar-rows"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0.2 : 0.8, ease: EASE }}
                >
                  {s.rest.map((r, i) => (
                    <motion.a
                      key={r.id}
                      className="ar-row"
                      href={r.link}
                      {...ext}
                      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: Math.min(i, 10) * 0.04 }}
                    >
                      <Thumb a={r} />
                      <span className="ar-row__pub ar-row__pub--wide">{r.publisher.toUpperCase()}</span>
                      <span className="ar-row__body">
                        <span className="ar-row__pub ar-row__pub--narrow">
                          {r.publisher.toUpperCase()}
                        </span>
                        <span className="ar-row__title">{r.label}</span>
                        {r.text ? <span className="ar-row__text">{r.text}</span> : null}
                      </span>
                      <span className="ar-row__arr" aria-hidden="true">→</span>
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        );
      })}
    </main>
  );
};
