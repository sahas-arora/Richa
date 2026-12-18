import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./motion/Reveal";
import "../sass/layout/siteFooter.scss";

// New footer for upgraded pages. Matches the footer in _handoff/wireframes/*.dc.html
// Desktop: 3 columns (wordmark · email · socials as words).
// iPad / phone: stacked and centred, socials as 44px icon buttons.

// Confirmed by Ankita (18 Dec 2026): footer uses info@richa.com.
export const FOOTER_EMAIL = "info@richa.com";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/richagoyalsikri/",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/richa-goyal-sikri-172679191/",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@richagoyalsikri",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" />
      </svg>
    ),
  },
];

const SiteFooter = () => {
  const reduce = useReducedMotion();
  return (
  <motion.footer
    className="sf"
    initial={{ opacity: 0, y: reduce ? 0 : 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: reduce ? 0.6 : 1.2, ease: EASE }}
  >
    <Link to="/" className="sf__mark" aria-label="Richa Goyal Sikri, home">
      RICHA GOYAL SIKRI
    </Link>
    <a className="sf__email" href={`mailto:${FOOTER_EMAIL}`}>
      {FOOTER_EMAIL.toUpperCase()}
    </a>
    <div className="sf__social">
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          className="sf__soc"
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
        >
          <span className="sf__soc-word">{s.label.toUpperCase()}</span>
          <span className="sf__soc-icon">{s.icon}</span>
        </a>
      ))}
    </div>
  </motion.footer>
  );
};

export default SiteFooter;
