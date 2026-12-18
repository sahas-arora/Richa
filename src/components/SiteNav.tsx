import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";

/*
 * Site navigation, built from _handoff/wireframes/Main.dc.html.
 * Desktop (1100px and up): wordmark + top bar with About / Articles / Services
 * dropdowns, Appearances, The Book and a Contact button.
 * Under 1100px: wordmark + 44px burger that opens a full-screen menu
 * with accordions for the three dropdown groups.
 */

type SubLink = { label: string; to: string };
type NavEntry = {
  label: string;
  to: string;
  /** Paths that count as "this section" for the active underline. */
  match: string[];
  children?: SubLink[];
};

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

const NAV: NavEntry[] = [
  {
    label: "About",
    to: "/profile",
    match: ["/profile", "/testimonials"],
    children: [
      { label: "Profile", to: "/profile" },
      { label: "Testimonials", to: "/testimonials" },
    ],
  },
  {
    label: "Articles",
    to: "/articles",
    match: ["/articles"],
    children: ["Diamonds", "Gemstones", "Jewellery", "Watches", "No Stone Unturned"].map(
      (label) => ({ label, to: `/articles#${slug(label)}` })
    ),
  },
  {
    label: "Services",
    to: "/services",
    match: ["/services"],
    children: [
      { label: "Digital Campaigns", to: "/services#digital-campaigns" },
      { label: "Articles", to: "/services#articles" },
      { label: "Creative Writing", to: "/services#creative-writing" },
      { label: "Masterclasses", to: "/services#masterclasses" },
      // Hash matches the Services page tab name ("Panels & Speaking Engagements").
      { label: "Panels & Speaking", to: "/services#panels-&-speaking-engagements" },
    ],
  },
  // Appearances page is planned (see CLAUDE.md build order); the route is a placeholder for now.
  { label: "Appearances", to: "/appearances", match: ["/appearances"] },
  { label: "The Book", to: "/book", match: ["/book"] },
];

const CONTACT = { label: "Contact", to: "/contact" };

const EASE = [0.22, 1, 0.36, 1] as const;

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    className={`snav__chev${open ? " is-open" : ""}`}
    aria-hidden="true"
    width="9"
    height="9"
    viewBox="0 0 10 10"
  >
    <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

/* ---------------- Desktop dropdown item ---------------- */

const DesktopItem = ({ item, active }: { item: NavEntry; active: boolean }) => {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number>();
  const reduce = useReducedMotion();

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  if (!item.children) {
    return (
      <li className="snav__item">
        <Link to={item.to} className={`snav__link${active ? " is-active" : ""}`}>
          {item.label}
        </Link>
      </li>
    );
  }

  const menuId = `snav-menu-${slug(item.label)}`;

  return (
    <li
      className="snav__item has-menu"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        to={item.to}
        className={`snav__link${active ? " is-active" : ""}${open ? " is-open" : ""}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
      >
        {item.label}
        <Chevron open={open} />
      </Link>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={menuId}
            className="snav__menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {item.children.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className="snav__menu-link" onClick={() => setOpen(false)}>
                  {c.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

/* ---------------- Burger + full-screen menu ---------------- */

const MobileMenu = ({ onClose, isActive }: { onClose: () => void; isActive: (i: NavEntry) => boolean }) => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const rise = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay: 0.12 + i * 0.06 },
        };

  return (
    <motion.div
      className="snav-panel"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      data-lenis-prevent
    >
      <div className="snav-panel__top">
        <Link to="/" className="snav__wordmark" onClick={onClose}>
          Richa Goyal Sikri
        </Link>
        <button ref={closeRef} type="button" className="snav__burger" aria-label="Close menu" onClick={onClose}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>

      <nav aria-label="Mobile" className="snav-panel__list">
        {NAV.map((item, i) => {
          const isOpen = expanded === item.label;
          const panelId = `snav-acc-${slug(item.label)}`;
          return (
            <motion.div key={item.label} className="snav-panel__row" {...rise(i)}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className={`snav-panel__link${isActive(item) ? " is-active" : ""}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                  >
                    {item.label}
                    <span className="snav-panel__sign" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        id={panelId}
                        className="snav-panel__sub"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0.01 : 0.45, ease: EASE }}
                      >
                        {item.children.map((c) => (
                          <li key={c.to}>
                            <Link to={c.to} onClick={onClose}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  to={item.to}
                  className={`snav-panel__link${isActive(item) ? " is-active" : ""}`}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              )}
            </motion.div>
          );
        })}
      </nav>

      <motion.div className="snav-panel__cta" {...rise(NAV.length)}>
        <Link to={CONTACT.to} className="snav__cta" onClick={onClose}>
          {CONTACT.label}
        </Link>
      </motion.div>
    </motion.div>
  );
};

/* ---------------- Header ---------------- */

export const SiteNav = ({ overlay = false }: { overlay?: boolean }) => {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const lenis = useLenis();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const isActive = (item: NavEntry) => item.match.some((p) => pathname.startsWith(p));

  // Close the menu whenever the page (or section) changes.
  useEffect(() => setMenuOpen(false), [pathname, hash]);

  // Freeze page scroll behind the full-screen menu.
  useEffect(() => {
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen, lenis]);

  // Header tucks away when scrolling down and comes back (on a dark bar) when scrolling up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`snav${overlay ? " snav--overlay" : ""}${scrolled ? " is-scrolled" : ""}${hidden && !menuOpen ? " is-hidden" : ""}`}
      >
        <Link to="/" className="snav__wordmark">
          Richa Goyal Sikri
        </Link>

        <nav aria-label="Main" className="snav__desktop">
          <ul className="snav__list">
            {NAV.map((item) => (
              <DesktopItem key={item.label} item={item} active={isActive(item)} />
            ))}
            <li className="snav__item">
              <Link to={CONTACT.to} className={`snav__cta${pathname === "/contact" ? " is-active" : ""}`}>
                {CONTACT.label}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="snav__burger snav__burger--open"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={closeMenu} isActive={isActive} />}
      </AnimatePresence>
    </>
  );
};

export default SiteNav;
