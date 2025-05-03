import { useState } from "react";
import { Home } from "./pages/Home";
import { Splash } from "./pages/Splash";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Profile } from "./pages/Profile";
import { Contact } from "./pages/Contact";
import { Articles } from "./pages/Articles";
// import { DigitalCampaigns } from "./pages/DigitalCampaigns";

import { ReactLenis } from "lenis/react";
import { UpdatedDC } from "./pages/campaigns/UpdatedDC";
import { NewNaV } from "./components/NewNav";
import { Gallery } from "./pages/Gallery/Gallery";
import { Book } from "./pages/book/Book";
import { Services } from "./pages/services/Services";
import FooterNew from "./components/FooterNew";

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(true);

  // const lenis = useLenis();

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
        <Route path="/campaigns" element={<UpdatedDC />} />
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
        {/* <Route path="/campaigns" element={<DigitalCampaigns />} /> */}
      </Routes>
      <FooterNew footerWidth="90vw" footerHeight="50px" borderRadius="10px" />
    </BrowserRouter>
  );
};
export default App;
