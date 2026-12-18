import "../../sass/pages/testimonials-page.scss";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, EASE } from "../../components/motion/Reveal";
import { TESTIMONIALS } from "../../data/testimonials";
import type { Testimonial } from "../../data/testimonials";
import heroImg from "../../assets/images/testimonials/testimonials-hero.webp";

// Two paragraphs or fewer: show everything (as in the wireframe for Ronny Totah).
// Longer: first paragraph as the quote, the rest behind "Read more".
const Row = ({ t, index }: { t: Testimonial; index: number }) => {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const [first, ...rest] = t.text;
  const collapsible = t.text.length > 2;
  const showRest = !collapsible || open;
  const restId = `ts-more-${index}`;

  return (
    <Reveal>
      <article className="ts-row">
      <div className="ts-row__side">
        <span className="ts-row__num" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="ts-row__who">
          <h2 className="ts-row__name">{t.name}</h2>
          <div className="ts-row__roles">
            {t.designations.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>
        {t.img && (
          <div className="ts-row__img">
            <img src={t.img} alt="" loading="lazy" />
          </div>
        )}
      </div>

      <div className="ts-row__body">
        <p className="ts-row__quote">{first}</p>
        <AnimatePresence initial={false}>
          {showRest && rest.length > 0 && (
            <motion.div
              key="rest"
              id={restId}
              className="ts-row__rest"
              initial={collapsible ? { opacity: 0, height: 0 } : false}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduce ? 0.3 : 0.8, ease: EASE }}
            >
              {rest.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        {collapsible && (
          <button
            type="button"
            className="ts-more"
            aria-expanded={open}
            aria-controls={restId}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "READ LESS" : "READ MORE"}
            <span className="ts-more__icon" aria-hidden="true">
              {open ? "−" : "+"}
            </span>
          </button>
        )}
      </div>
      </article>
    </Reveal>
  );
};

export const Testimonials = (): JSX.Element => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));

  return (
    <main className="ts">
      <section className="ts-hero">
        <motion.div className="ts-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="ts-hero__shade" />
        </motion.div>
        <motion.h1
          className="ts-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
        >
          TESTIMONIALS
        </motion.h1>
      </section>

      <section className="ts-list">
        {TESTIMONIALS.map((t, i) => (
          <Row key={t.name} t={t} index={i} />
        ))}
      </section>
    </main>
  );
};
