import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

/**
 * Opens every page at the top when you move to it (nav bar, footer, buttons).
 * A link to a #section on the same page (tabs, chips, "Explore all") is left
 * alone. A link to a #section on another page (e.g. /articles#diamonds) starts
 * from the top too, then that page scrolls down to its section.
 */
export const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const lenis = useLenis(); // undefined on phones (no smooth scroll there)
  const lastPath = useRef(pathname);

  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (hash && samePage) return;
    lenis?.resize();
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, key]);

  return null;
};

export default ScrollToTop;
