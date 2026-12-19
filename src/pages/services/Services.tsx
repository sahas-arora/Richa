import "../../sass/pages/services-page.scss";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal, EASE } from "../../components/motion/Reveal";
import {
  ARTICLE_CATEGORIES,
  PROCESS_STEPS,
  SERVICES,
  slugFromHash,
} from "../../data/servicesPage";
import type { Service } from "../../data/servicesPage";

// Sharp photos from the live site (the wireframe ones only exist small and blurred).
import dcPhotoTablet from "../../assets/images/services/v2/dc-photo-diamonds.webp";
import dcPhotoCards from "../../assets/images/services/v2/dc-photo-garnets.webp";
import stonesStrip from "../../assets/images/services/v2/writing-stones-strip.webp";

// Services page (upgrade). Matches _handoff/wireframes/Services*.dc.html
// One page, five tabs. Tabs are linkable: /services#masterclasses etc.

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

// How far down the sticky tab bar should sit: under the site header while
// the header is showing, at the very top once the header slides away.
const useHeaderOffset = () => {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const nav = document.querySelector(".snav") as HTMLElement | null;
    if (!nav) return;
    const update = () =>
      setOffset(nav.classList.contains("is-hidden") ? 0 : nav.offsetHeight);
    update();
    const mo = new MutationObserver(update);
    mo.observe(nav, { attributes: true, attributeFilter: ["class"] });
    const ro = new ResizeObserver(update);
    ro.observe(nav);
    return () => {
      mo.disconnect();
      ro.disconnect();
    };
  }, []);
  return offset;
};

const toTop = () => window.scrollTo(0, 0);

// Smooth-scrolls to an element on this page, leaving room for the tab bar.
const ScrollButton = ({ label, href }: Service["cta"]) => {
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    e.preventDefault();
    const tabs = (document.querySelector(".sv-tabs") as HTMLElement | null)?.offsetHeight ?? 0;
    const target = el.getBoundingClientRect().top + window.scrollY - tabs - 110;
    if (lenis) lenis.scrollTo(target, { immediate: !!reduce, duration: 1.4 });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <a className="sv-btn" href={href} onClick={onClick}>
      {label}
    </a>
  );
};

const Button = ({ label, href, external }: Service["cta"]) =>
  href.startsWith("#") ? (
    <ScrollButton label={label} href={href} />
  ) : external ? (
    <a className="sv-btn" href={href} {...ext}>
      {label}
    </a>
  ) : (
    <Link className="sv-btn" to={href} onClick={toTop}>
      {label}
    </Link>
  );

const Contact = () => <Button label="GET IN TOUCH" href="/contact" />;

const Panel = ({ s }: { s: Service }) => (
  <div className="sv-panel">
    {/* Testimonial */}
    <Reveal as="figure" className="sv-quote">
        <span className="sv-quote__mark" aria-hidden="true">
          “
        </span>
        <blockquote>{s.quote.text}</blockquote>
        <figcaption>
          <span className="sv-quote__name">{s.quote.name}</span>
          <span className="sv-quote__role">{s.quote.role}</span>
        </figcaption>
    </Reveal>

    {/* Intro: heading + photo + text */}
    <section className="sv-intro">
      <Reveal className="sv-intro__head">
        <span className="sv-label">{s.eyebrow}</span>
        <h2 className="sv-h2">{s.heading}</h2>
      </Reveal>
      <Reveal className="sv-img sv-intro__img" delay={0.1}>
        <img src={s.img} alt="" decoding="async" />
      </Reveal>
      <Reveal className="sv-intro__text" delay={0.15}>
        <p className="sv-p">{s.intro}</p>
        <Button {...s.cta} />
      </Reveal>
    </section>

    {/* Articles tab: links into the Articles page sections */}
    {s.slug === "articles" && (
      <section className="sv-block sv-block--rule" id="all-articles">
        <Reveal as="h2" className="sv-h3">
          EXPLORE ALL ARTICLES
        </Reveal>
        <Reveal className="sv-links">
          {ARTICLE_CATEGORIES.map((c) => (
            <Link key={c} className="sv-lnk" to={`/articles#${slug(c)}`}>
              <span>{c.toUpperCase()}</span>
              <span className="sv-lnk__arr" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </Reveal>
      </section>
    )}

    {/* Cards */}
    {s.cards && (
      <>
        <Reveal as="h2" className="sv-h3">
          {s.cardsHeading}
        </Reveal>
        <section className="sv-cards" id="cards">
          {s.cards.map((c, i) => (
            <Reveal key={c.link} delay={(i % 4) * 0.08} distance={28}>
              <a className="sv-card" href={c.link} {...ext}>
                <div className="sv-img sv-card__img">
                  <img src={c.img} alt="" loading="lazy" decoding="async" />
                </div>
                <span className="sv-card__pub">{c.publisher.toUpperCase()}</span>
                <span className="sv-card__title">{c.label}</span>
                <span className="sv-card__more">{s.cardsMore} →</span>
              </a>
            </Reveal>
          ))}
        </section>
      </>
    )}

    {/* Digital Campaigns: Richa's process + two straight photos */}
    {s.slug === "digital-campaigns" && (
      <>
        <section className="sv-block sv-block--rule sv-process">
          <Reveal as="h2" className="sv-h3">
            RICHA'S PROCESS:
          </Reveal>
          <ol className="sv-steps">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" className="sv-step" key={step} delay={i * 0.08} distance={24}>
                <span className="sv-step__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="sv-step__t">{step}</span>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <Contact />
          </Reveal>
        </section>
        <section className="sv-photos">
          <Reveal className="sv-img sv-img--crop">
            <img src={dcPhotoTablet} alt="" loading="lazy" decoding="async" />
          </Reveal>
          <Reveal className="sv-img sv-img--crop" delay={0.1}>
            <img src={dcPhotoCards} alt="" loading="lazy" decoding="async" />
          </Reveal>
        </section>
      </>
    )}

    {/* Creative Writing: rough-stone strip (transparent) */}
    {s.slug === "creative-writing" && (
      <Reveal className="sv-strip">
        <img src={stonesStrip} alt="Rough gemstones" loading="lazy" decoding="async" />
      </Reveal>
    )}

    {/* Closing text + button */}
    {s.outro && (
      <section className="sv-block sv-block--rule sv-outro">
        {s.outro.heading && (
          <Reveal as="h2" className="sv-h3">
            {s.outro.heading}
          </Reveal>
        )}
        <Reveal>
          <p className="sv-p">{s.outro.text}</p>
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
        {s.slug === "creative-writing" && (
          <Reveal as="span" className="sv-credit">
            Photo: GEMFIELDS
          </Reveal>
        )}
      </section>
    )}
  </div>
);

export const Services = (): JSX.Element => {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const { hash } = useLocation();
  const [active, setActive] = useState(() => slugFromHash(hash) ?? SERVICES[0].slug);
  const anchorRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const headerOffset = useHeaderOffset();

  // Bring the top of the tab content into view (only if we're below it).
  const scrollToTabs = useCallback(
    (force = false) => {
      const el = anchorRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (!force && window.scrollY < top) return;
      const navH = (document.querySelector(".snav") as HTMLElement | null)?.offsetHeight ?? 0;
      const target = Math.max(0, top - (window.scrollY > top ? navH : 0));
      if (lenis) lenis.scrollTo(target, { immediate: !!reduce, duration: 1.2 });
      else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    },
    [lenis, reduce]
  );

  // Links like /services#masterclasses (from the menu) open that tab.
  useEffect(() => {
    const s = slugFromHash(hash);
    if (!s) return;
    setActive(s);
    const t = window.setTimeout(() => scrollToTabs(true), 200);
    return () => window.clearTimeout(t);
  }, [hash, scrollToTabs]);

  // Phone: keep the active tab visible in the swipeable row.
  useEffect(() => {
    const bar = barRef.current;
    const tab = bar?.querySelector<HTMLElement>(".sv-tab.is-active");
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({
      left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active, reduce]);

  const onTab = (e: MouseEvent<HTMLAnchorElement>, s: string) => {
    e.preventDefault();
    window.history.replaceState(null, "", `#${s}`);
    setActive(s);
    scrollToTabs();
  };

  const current = SERVICES.find((s) => s.slug === active) ?? SERVICES[0];

  return (
    <main className="sv">
      <section className="sv-hero">
        <motion.h1
          className="sv-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
        >
          SERVICES
        </motion.h1>
      </section>

      <div ref={anchorRef} />
      <nav
        ref={barRef}
        aria-label="Services"
        className="sv-tabs"
        style={{ top: headerOffset }}
      >
        {SERVICES.map((s) => (
          <a
            key={s.slug}
            href={`#${s.slug}`}
            className={`sv-tab${s.slug === active ? " is-active" : ""}`}
            aria-current={s.slug === active ? "page" : undefined}
            onClick={(e) => onTab(e, s.slug)}
          >
            {s.tab}
          </a>
        ))}
      </nav>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Panel s={current} />
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export default Services;
