import "../../sass/pages/profile-page.scss";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Reveal, EASE } from "../../components/motion/Reveal";

import heroImg from "../../assets/images/profile/v2/profile-hero.webp";
import portraitImg from "../../assets/images/profile/v2/profile-portrait-cutout.webp";
import atWorkImg from "../../assets/images/profile/v2/profile-at-work-colour.webp";
import bookImg from "../../assets/images/profile/v2/profile-book-brick-wall.webp";
import journey1 from "../../assets/images/profile/v2/journey-gem-inspection.webp";
import journey2 from "../../assets/images/profile/v2/journey-cutting-wheel.webp";
import journey3 from "../../assets/images/profile/v2/journey-mine-visit.webp";

const facts = [
  { n: "20", l: "Years in travel leadership" },
  { n: "100K+", l: "Instagram community" },
  { n: "24", l: "True stories in No Stone Unturned", short: "True stories" },
  { n: "4", l: "Years of research for the book", short: "Years of research" },
];

const publications = [
  "Robb Report",
  "ELLE",
  "Harper's Bazaar",
  "Vogue Singapore",
  "India Today",
  "Natural Diamond Council",
];

const journey = [
  {
    yr: "20 yrs",
    img: journey1,
    alt: "Richa inspecting a gem under a lamp with a gem cutter",
    title: "Leadership in travel and tourism",
    text: "Two decades in leadership roles, her last as Executive Director for STIC Travel Group.",
  },
  {
    yr: "2014",
    img: journey2,
    alt: "Richa at a gem cutting wheel",
    title: "Visiting mines and manufacturing centres",
    text: "The experiences and learnings that led to the career switch.",
  },
  {
    yr: "2018",
    img: journey3,
    alt: "Richa on a visit to a gem mine",
    title: "A second career in storytelling",
    text: "Edutainment that combines her training as a marketeer with digital storytelling, research and communication — custom campaigns for gem and jewellery brands around the world.",
    short:
      "Edutainment that combines her training as a marketeer with digital storytelling, research and communication.",
  },
];

const INTERVIEW_URL =
  "https://thecapitalyst.co/luxury-journalist-gemologist-richa-goyal-sikri-i-am-always-looking-for-life-in-a-stone-on-finding-character-beyond-the-surface/";

const Arrow = () => <span className="pf-cta__line" aria-hidden="true" />;

export const Profile = (): React.JSX.Element => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Hero image drifts at ~0.2x scroll; the portrait lifts slightly.
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));
  const portraitY = useTransform(scrollY, (v) => (reduce ? 0 : v * -0.06));

  return (
    <main className="pf">
      {/* HERO */}
      <section className="pf-hero">
        <motion.div className="pf-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="pf-hero__shade" />
        </motion.div>

        <motion.h1
          className="pf-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          PROFILE
        </motion.h1>

        <motion.div
          className="pf-hero__portrait"
          style={{ y: portraitY }}
        >
          <motion.img
            src={portraitImg}
            alt="Richa Goyal Sikri"
            width={760}
            height={950}
            initial={{ opacity: 0, y: reduce ? 0 : 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          />
        </motion.div>

        <motion.div
          className="pf-hero__intro"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
        >
          <p className="pf-hero__name">RICHA GOYAL SIKRI</p>
          <p className="pf-hero__roles">
            Writer, Journalist, Gemologist,<br className="pf-br" /> Author,
            Digital Storyteller
          </p>
          <p className="pf-hero__spec">
            Specialising in Gemstones, Diamonds, Vintage
            <br className="pf-br" /> and Contemporary Jewellery.
          </p>
        </motion.div>
      </section>

      {/* QUOTE + BIO */}
      <section className="pf-bio">
        <Reveal as="p" className="pf-bio__quote">
          “I AM ALWAYS LOOKING FOR LIFE IN A STONE.”
        </Reveal>
        <Reveal className="pf-bio__body" delay={0.1}>
          <p>
            Richa Goyal Sikri is a journalist, gemmologist, digital storyteller,
            and author of{" "}
            <em>No Stone Unturned: the hunt for African gems</em> (a collection
            of 24 true short stories). She holds an MBA in Marketing from the
            International Management Institute, a BCom (Hons) from Delhi
            University, and is a coloured gemstone specialist having completed
            several advance level courses by the Gemological Institute of
            America (GIA).
          </p>
          <a
            className="pf-cta"
            href={INTERVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            IN CONVERSATION <Arrow />
          </a>
        </Reveal>
      </section>

      {/* AT WORK + SINCE 2018 */}
      <section className="pf-work">
        <div className="pf-work__img pf-photo">
          <img src={atWorkImg} alt="Richa speaking at a gem talk" loading="lazy" />
        </div>
        <Reveal className="pf-work__card">
          <span className="pf-label">SINCE 2018</span>
          <p>
            Richa has delivered a diverse body of work ranging from bespoke
            'Gem Journeys', articles in prestigious publications,
            presentations, to storytelling campaigns delivered to a highly
            engaged community of over 100,000 on her Instagram account.
          </p>
        </Reveal>
      </section>

      {/* FACTS */}
      <section className="pf-facts">
        {facts.map((f, i) => (
          <Reveal key={f.l} className="pf-fact" delay={(i % 4) * 0.1}>
            <span className="pf-fact__n">{f.n}</span>
            <span className="pf-fact__l">
              {f.short ? (
                <>
                  <span className="pf-long">{f.l}</span>
                  <span className="pf-short">{f.short}</span>
                </>
              ) : (
                f.l
              )}
            </span>
          </Reveal>
        ))}
      </section>

      {/* WRITES FOR */}
      <section className="pf-writes">
        <Reveal as="span" className="pf-label pf-writes__label">
          WRITES FOR
        </Reveal>
        <p className="pf-sr">
          Richa has written and continues to work for several prestigious
          publications such as Robb Report, ELLE, Harper's Bazaar, Vogue
          Singapore, India Today, Natural Diamond Council.
        </p>
        <div className="pf-ticker" aria-hidden="true">
          <div className="pf-ticker__track">
            {[0, 1].map((copy) =>
              publications.map((p) => (
                <span key={`${copy}-${p}`} className="pf-ticker__item">
                  <span>{p}</span>
                  <span className="pf-ticker__star">✦</span>
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* WHERE THE JOURNEY BEGAN */}
      <section className="pf-journey">
        <div className="pf-journey__head">
          <Reveal as="h2" className="pf-journey__title">
            Where the
            <br className="pf-br-keep" /> journey began
          </Reveal>
          <Reveal as="p" className="pf-journey__lede" delay={0.1}>
            Twenty years in travel. Then mines, cutting floors and a second
            life in gems.
          </Reveal>
        </div>
        <motion.div
          className="pf-journey__line"
          initial={{ scaleX: reduce ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <div className="pf-journey__grid">
          {journey.map((j, i) => (
            <Reveal
              key={j.yr}
              as="article"
              className={`pf-step pf-step--${i + 1}`}
              delay={i * 0.12}
            >
              <span className="pf-step__dot" aria-hidden="true" />
              <span className="pf-step__yr">{j.yr}</span>
              <div className="pf-step__img pf-photo">
                <img src={j.img} alt={j.alt} loading="lazy" />
              </div>
              <span className="pf-step__title">{j.title}</span>
              <span className="pf-step__text">
                {j.short ? (
                  <>
                    <span className="pf-long">{j.text}</span>
                    <span className="pf-short">{j.short}</span>
                  </>
                ) : (
                  j.text
                )}
              </span>
            </Reveal>
          ))}
        </div>
        <p className="pf-sr">
          Her journey in the gem and jewellery sector began in 2018 when after
          spending 20 years in various leadership positions within the travel
          and tourism industry (her last role as Executive Director for STIC
          Travel Group), she decided to pursue a second career as a writer,
          journalist and storyteller.
        </p>
      </section>

      {/* THE BOOK */}
      <section className="pf-book">
        <div className="pf-book__bg">
          <img src={bookImg} alt="Richa Goyal Sikri holding No Stone Unturned" loading="lazy" />
        </div>
        <div className="pf-book__shade" />
        <div className="pf-book__copy">
          <Reveal className="pf-book__inner">
          <span className="pf-label">THE BOOK · GEMFIELDS · 2024</span>
          <p className="pf-book__title">No Stone Unturned</p>
          <p className="pf-book__text">
            <span className="pf-long">
              In 2020, Gemfields (a leader in responsible gem mining)
              commissioned Richa to write a book, published in 2024 after 4
              years of in-depth interviews and research: 24 adventure stories
              based on actual events related to African gems.
            </span>
            <span className="pf-short">
              24 adventure stories based on actual events related to African
              gems, after 4 years of in-depth interviews and research.
            </span>
          </p>
          <Link
            className="pf-cta"
            to="/book"
            onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
          >
            EXPLORE THE BOOK <Arrow />
          </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
};
