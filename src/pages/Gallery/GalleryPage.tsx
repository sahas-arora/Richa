import "../../sass/pages/gallery-page.scss";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, EASE } from "../../components/motion/Reveal";
import { galleryChapters, gallerySmallSpans } from "../../data/gallery";
import heroImg from "../../assets/images/gallery-page/gallery-hero.webp";

// Gallery page (new). Matches _handoff/wireframes/Gallery*.dc.html
// Three chapters, each a bento grid of photos. Photos only, no captions.

const files = import.meta.glob<string>("../../assets/images/gallery-page/g*.webp", {
  eager: true,
  import: "default",
});
const src = (name: string) => files[`../../assets/images/gallery-page/${name}.webp`];

const area = ([c, cs, r, rs]: number[]) => ({ col: `${c} / span ${cs}`, row: `${r} / span ${rs}` });
const pad = (n: number) => String(n).padStart(2, "0");

export const GalleryPage = (): JSX.Element => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));

  return (
    <main className="gl">
      {/* ---------- hero ---------- */}
      <section className="gl-hero">
        <motion.div className="gl-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="gl-hero__shade" />
        </motion.div>
        <motion.h1
          className="gl-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          GALLERY
        </motion.h1>
      </section>

      {/* ---------- intro ---------- */}
      <Reveal as="section" className="gl-intro">
        <p>A visual notebook of stones, jewels and moments from Richa's work, in three chapters, 52 images.</p>
        <span className="gl-intro__index">
          <span>I. STONES</span>
          <span aria-hidden="true">·</span>
          <span>II. JEWELS</span>
          <span aria-hidden="true">·</span>
          <span>III. IN THE FIELD</span>
        </span>
      </Reveal>

      {/* ---------- chapters ---------- */}
      {galleryChapters.map((ch) => (
        <section key={ch.id} id={ch.id} className="gl-ch">
          <Reveal className="gl-ch__head">
            <span className="gl-ch__label">{ch.label}</span>
            <div className="gl-ch__row">
              <h2>{ch.title}</h2>
              <span>{ch.text}</span>
            </div>
          </Reveal>

          <div className="gl-bento">
            {ch.tiles.map((tile, i) => {
              const d = area(tile.desk);
              const s = area(gallerySmallSpans[i]);
              const style = {
                "--dc": d.col,
                "--dr": d.row,
                "--sc": s.col,
                "--sr": s.row,
              } as CSSProperties;
              return (
                <motion.figure
                  key={tile.n}
                  className="gl-tile"
                  style={style}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.12 }}
                  transition={{ duration: 1, ease: EASE, delay: (i % 6) * 0.09 }}
                >
                  <img src={src(tile.file)} alt={`Gallery image ${pad(tile.n)}`} loading="lazy" decoding="async" />
                  <span className="gl-tile__num" aria-hidden="true">{pad(tile.n)}</span>
                </motion.figure>
              );
            })}
          </div>
        </section>
      ))}

      <div className="gl-end" />
    </main>
  );
};

export default GalleryPage;
