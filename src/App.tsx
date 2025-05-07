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
import TestCluster from "./components/TestCluster";

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <BrowserRouter>
      <NewNaV />
      <Routes>
        <Route
          path="/"
          element={showSplash ? <Splash onFinish={setShowSplash} /> : <Home />}
        />
        <Route path="/profile" element={<Profile />} />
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
        <Route path="/book" element={<Book />} />
        <Route path="/services" element={<Services />} />
        <Route path="/campaigns" element={<DigitalCampaigns />} />
        <Route path="/cluster" element={<TestCluster />} />
      </Routes>
      <FooterNew />
    </BrowserRouter>
  );
};
export default App;
