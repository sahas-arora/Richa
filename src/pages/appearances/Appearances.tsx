import "../../sass/pages/appearances-page.scss";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, EASE } from "../../components/motion/Reveal";
import { APPEARANCES, FILTERS, UPCOMING } from "../../data/appearances";
import type { Appearance } from "../../data/appearances";
import heroImg from "../../assets/images/appearances/christies-hk-centre.webp";

// Appearances page (upgrade). Matches _handoff/wireframes/Appearances*.dc.html
// Hero · intro + filter chips · Upcoming · Recent (3 events with photos) · Earlier rows.

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const Tag = ({ type }: { type: string }) => <span className="ap-tag">{type}</span>;

const RecentEvent = ({ e }: { e: Appearance }) => {
  const [l, c, r] = e.photos!;
  return (
    <Reveal as="article" className={`ap-ev${e.bright ? " ap-ev--bright" : ""}`} distance={32}>
      <div className="ap-ev__head">
        <div className="ap-ev__text">
          <span className="ap-label">
            {e.date} · {e.city}
          </span>
          <h3 className="ap-ev__title">{e.title}</h3>
          <span className="ap-ev__host">{e.host}</span>
          {e.desc && <span className="ap-ev__desc">{e.desc}</span>}
        </div>
        <Tag type={e.type} />
      </div>

      {/* Desktop: left · Richa (centre, wide) · right. iPad/phone: Richa on top, two below. */}
      <div className="ap-photos">
        <div className="ap-img ap-img--l">
          <img src={l.src} alt={l.alt} style={{ objectPosition: l.pos }} loading="lazy" decoding="async" />
        </div>
        <div className="ap-img ap-img--c">
          <img src={c.src} alt={c.alt} style={{ objectPosition: c.pos }} loading="lazy" decoding="async" />
        </div>
        <div className="ap-img ap-img--r">
          <img src={r.src} alt={r.alt} style={{ objectPosition: r.pos }} loading="lazy" decoding="async" />
        </div>
      </div>

      {e.link && (
        <a className="ap-lnk" href={e.link} {...ext}>
          <span>{e.linkLabel}</span>
          <span className="ap-arr" aria-hidden="true">
            →
          </span>
        </a>
      )}
    </Reveal>
  );
};

const EarlierRow = ({ e }: { e: Appearance }) => {
  const inner = (
    <>
      <span className="ap-row__when ap-label">
        {e.date} · {e.city}
      </span>
      <span className="ap-row__tag">
        <Tag type={e.type} />
      </span>
      <span className="ap-row__body">
        <span className="ap-row__title">{e.title}</span>
        <span className="ap-row__host">{e.host}</span>
      </span>
      {e.link && (
        <span className="ap-arr ap-row__arr" aria-hidden="true">
          <span className="ap-row__more">READ COVERAGE </span>→
        </span>
      )}
    </>
  );
  return e.link ? (
    <a className="ap-row is-link" href={e.link} {...ext}>
      {inner}
    </a>
  ) : (
    <div className="ap-row">{inner}</div>
  );
};

export const Appearances = (): JSX.Element => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));
  const [filter, setFilter] = useState("All");

  const shown =
    filter === "All" ? APPEARANCES : APPEARANCES.filter((e) => e.type === filter.toUpperCase());
  const recent = shown.filter((e) => e.photos);
  const earlier = shown.filter((e) => !e.photos);

  return (
    <main className="ap">
      <section className="ap-hero">
        <motion.div className="ap-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="ap-hero__shade" />
        </motion.div>
        <motion.h1
          className="ap-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
        >
          APPEARANCES
        </motion.h1>
      </section>

      <section className="ap-intro">
        <Reveal as="p" className="ap-intro__p">
          Talks, panels, masterclasses and conversations on gemstones, diamonds and jewellery — from
          Geneva to Doha to Singapore.
        </Reveal>
        <Reveal className="ap-filters" delay={0.1}>
          <div role="group" aria-label="Filter appearances" className="ap-filters__row">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`ap-chip${f === filter ? " is-active" : ""}`}
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="ap-sec">
        <Reveal className="ap-upcoming">
          <span className="ap-label">UPCOMING</span>
          <span className="ap-upcoming__text">{UPCOMING}</span>
        </Reveal>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {recent.length > 0 && (
            <section className="ap-sec">
              <span className="ap-label ap-sec__label">RECENT</span>
              {recent.map((e) => (
                <RecentEvent key={e.title} e={e} />
              ))}
            </section>
          )}

          {earlier.length > 0 && (
            <section className="ap-sec ap-sec--last">
              <span className="ap-label ap-sec__label">EARLIER</span>
              <div className="ap-rows">
                {earlier.map((e, i) => (
                  <Reveal key={e.title} delay={i * 0.06} distance={24}>
                    <EarlierRow e={e} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export default Appearances;
