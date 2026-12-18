import "../../sass/pages/book-page.scss";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, EASE } from "../../components/motion/Reveal";
import { articles } from "../../data/articles";
import { vendorData } from "../../data/shopBook";
// Same sorting-line photo as the wireframe hero (the repo's sharper copy).
import heroImg from "../../assets/images/book/intro/richa_no_stone_unturned_desktop.png";
// Sharp shelf shot (the wireframe's signing photo only exists small).
import signingImg from "../../assets/images/book/book-outro-shelf.webp";

// The Book page (upgrade). Matches _handoff/wireframes/Book*.dc.html
// Media coverage comes from the site's own article data, so links and
// thumbnails stay exactly as they are on the live site.

const FIRST_ROW = 4;
const DEFAULT_COUNTRY = "Singapore";
// Vendors shown as a logo instead of a wordmark (as in the wireframe).
const LOGO_VENDORS = ["Kinokuniya"];

const coverage =
  articles.find((c) => c.name === "No Stone Unturned")?.articles ?? [];

type Article = (typeof coverage)[number];

const CoverageCard = ({ a, delay = 0 }: { a: Article; delay?: number }) => (
  <Reveal delay={delay}>
    <a
      className="bk-card"
      href={a.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="bk-card__img">
        <img src={a.img} alt="" loading="lazy" />
      </div>
      <span className="bk-card__pub">{a.publisher.toUpperCase()}</span>
      <span className="bk-card__ttl">{a.label}</span>
      <span className="bk-card__more">
        READ MORE <span aria-hidden="true">→</span>
      </span>
    </a>
  </Reveal>
);

export const Book = (): JSX.Element => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));

  const [expanded, setExpanded] = useState(false);
  const [country, setCountry] = useState(DEFAULT_COUNTRY);

  const first = coverage.slice(0, FIRST_ROW);
  const rest = coverage.slice(FIRST_ROW);

  return (
    <main className="bk">
      {/* ---------- hero ---------- */}
      <section className="bk-hero">
        <motion.div className="bk-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="bk-hero__shade" />
        </motion.div>

        <motion.span
          className="bk-hero__eyebrow"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          THE BOOK
        </motion.span>
        <motion.h1
          className="bk-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
        >
          NO STONE UNTURNED:
          <br />
          THE HUNT FOR AFRICAN GEMS
        </motion.h1>
        <motion.p
          className="bk-hero__text"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
        >
          Precious stones, high-value trades, death threats, bandits, hidden
          treasure and mineral splendour: eminent journalist and storyteller
          Richa Goyal Sikri takes us on a rollercoaster ride across the length
          and breadth of Africa with 24 short adventure stories based on true
          events spanning the last 60 years and starring some of the most
          extraordinary personalities ever to walk the face of our planet.
        </motion.p>
      </section>

      {/* ---------- media coverage ---------- */}
      <section className="bk-sec">
        <Reveal className="bk-sec__head">
          <h2 className="bk-sec__title">MEDIA COVERAGE</h2>
        </Reveal>

        <div className="bk-cov">
          <div className="bk-grid">
            {first.map((a, i) => (
              <CoverageCard key={a.id} a={a} delay={(i % 4) * 0.1} />
            ))}
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key="more"
                id="bk-more"
                className="bk-grid"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: reduce ? 0.3 : 0.9, ease: EASE }}
                style={{ overflow: "hidden" }}
              >
                {rest.map((a, i) => (
                  <CoverageCard key={a.id} a={a} delay={(i % 4) * 0.08} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {rest.length > 0 && (
            <button
              type="button"
              className="bk-toggle"
              aria-expanded={expanded}
              aria-controls="bk-more"
              onClick={() => setExpanded((e) => !e)}
            >
              {expanded ? (
                <span className="bk-toggle__label">VIEW LESS</span>
              ) : (
                <>
                  <span className="bk-toggle__count" aria-hidden="true">
                    +{rest.length}
                  </span>
                  <span className="bk-toggle__label">VIEW ALL</span>
                </>
              )}
            </button>
          )}
        </div>
      </section>

      {/* ---------- shop the book ---------- */}
      <section className="bk-sec">
        <Reveal className="bk-sec__head">
          <h2 className="bk-sec__title">SHOP THE BOOK</h2>
        </Reveal>

        <Reveal className="bk-shop">
          <div className="bk-tabs" role="tablist" aria-label="Choose a region">
            {Object.keys(vendorData).map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={country === c}
                className={`bk-tab${country === c ? " is-active" : ""}`}
                onClick={() => setCountry(c)}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={country}
              className="bk-vendors"
              role="tabpanel"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {vendorData[country].map((v) => (
                <div className="bk-vendor" key={v.name}>
                  {LOGO_VENDORS.includes(v.name) ? (
                    <img className="bk-vendor__logo" src={v.icon} alt={v.name} />
                  ) : (
                    <span className="bk-vendor__name">{v.name.toUpperCase()}</span>
                  )}
                  <a
                    className="bk-shopnow"
                    href={v.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Shop now at ${v.name}`}
                  >
                    SHOP NOW
                  </a>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </section>

      {/* ---------- closing image ---------- */}
      <section className="bk-outro" aria-hidden="true">
        <img src={signingImg} alt="" loading="lazy" />
        <div className="bk-outro__shade" />
      </section>
    </main>
  );
};
