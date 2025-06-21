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
import useWindowDimensions from "./hooks/useWindowDimensions";

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(true);
  const { width } = useWindowDimensions();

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
      {width > 600 ?
        <ReactLenis root>
          <NewNaV showSplash={showSplash} />
          <Routes>
            <Route
              path="/"
              element={showSplash ? <Splash showSplash={showSplash} /> : <Home />}
            />
            <Route path="/profile" element={
              <Profile />
            } />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/articles"
              element={
                <Articles />
              }
            />
            <Route
              path="/testimonials"
              element={
                <Gallery />
              }
            />
            <Route path="/book" element={
              <Book />
            } />
            <Route path="/services" element={<Services />} />
            <Route path="/campaigns" element={
              <DigitalCampaigns />
            } />
          </Routes>
          {!showSplash ? <FooterNew /> : null}
        </ReactLenis>
        :
        <>
          <NewNaV showSplash={showSplash} />
          <Routes>
            <Route
              path="/"
              element={showSplash ? <Splash showSplash={showSplash} /> : <Home />}
            />
            <Route path="/profile" element={
              <Profile />
            } />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/articles"
              element={
                <Articles />
              }
            />
            <Route
              path="/testimonials"
              element={
                <Gallery />
              }
            />
            <Route path="/book" element={
              <Book />
            } />
            <Route path="/services" element={<Services />} />
            <Route path="/campaigns" element={
              <DigitalCampaigns />
            } />
          </Routes>
          {!showSplash ? <FooterNew /> : null}
        </>
      }
    </BrowserRouter>
  );
};
export default App;