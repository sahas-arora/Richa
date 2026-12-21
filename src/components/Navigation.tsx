import { useLocation } from "react-router-dom";
import { SiteNav } from "./SiteNav";

/**
 * New site nav on every page.
 * Homepage: hidden during the splash, then floats over the page
 * so the homepage layout and animation stay exactly as they were.
 */
export const Navigation = ({ showSplash }: { showSplash: boolean }) => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  if (isHome && showSplash) return null;
  return <SiteNav overlay={isHome} />;
};

export default Navigation;
