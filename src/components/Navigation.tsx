import { useLocation } from "react-router-dom";
import { NewNaV } from "./NewNav";
import { SiteNav } from "./SiteNav";

/**
 * The homepage keeps its original overlay nav (hard rule: homepage stays as is).
 * Every other page uses the new site nav from the wireframes.
 */
export const Navigation = ({ showSplash }: { showSplash: boolean }) => {
  const { pathname } = useLocation();
  return pathname === "/" ? <NewNaV showSplash={showSplash} /> : <SiteNav />;
};

export default Navigation;
