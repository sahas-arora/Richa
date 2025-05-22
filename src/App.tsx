import { useEffect, useState } from "react";
import { Home } from "./pages/Home";
import { Splash } from "./pages/Splash";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Profile } from "./pages/Profile/Profile";
import { Contact } from "./pages/Contact";
import { Articles } from "./pages/Articles";
import { DigitalCampaigns } from "./pages/campaigns/DigitalCampaigns";

import { ReactLenis } from "lenis/react";
import { NewNaV } from "./components/NewNav";
import { Gallery } from "./pages/Gallery/Gallery";
import { Book } from "./pages/book/Book";
import { Services } from "./pages/services/Services";
import FooterNew from "./components/FooterNew";

import "./sass/main.scss";

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // scroll to top on page reload
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    // unset showSplash to make footer visible
    const timer = setTimeout(() => {
      setShowSplash(false);
      // should be >= 1.3 + 1.1 = 2.4s (from animation: illuminate 1.3s ease-in-out 1.1s forwards;)
      // as loading animation starts after 1 sec and takes 
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <NewNaV />
      <Routes>
        <Route
          path="/"
          element={showSplash ? <Splash showSplash={showSplash} /> : <Home />}
        />
        <Route path="/profile" element={
          <ReactLenis root>
            <Profile />
          </ReactLenis>
        } />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/articles"
          element={
            <ReactLenis root>
              <Articles />
            </ReactLenis>
          }
        />
        <Route
          path="/gallery"
          element={
            <ReactLenis root>
              <Gallery />
            </ReactLenis>
          }
        />
        <Route path="/book" element={
          <ReactLenis root>
            <Book />
          </ReactLenis>
        } />
        <Route path="/services" element={<Services />} />
        <Route path="/campaigns" element={
          <ReactLenis root>
            <DigitalCampaigns />
          </ReactLenis>
        } />
      </Routes>
      {!showSplash ? <FooterNew /> : null}
    </BrowserRouter>
  );
};
export default App;