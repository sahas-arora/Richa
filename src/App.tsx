import { useState } from "react";
import { Home } from "./pages/Home";
import { Splash } from "./pages/Splash";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Profile } from "./pages/Profile";
import { Contact } from "./pages/Contact";
import { Articles } from "./pages/Articles";
import { DigitalCampaigns } from "./pages/DigitalCampaigns";

import { ReactLenis, useLenis } from "lenis/react";
import { UpdatedDC } from "./pages/UpdatedDC";

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(false);

  // const lenis = useLenis();


  return showSplash ? (
    <Splash onFinish={setShowSplash} />
  ) : (
    <ReactLenis root>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/campaigns" element={<UpdatedDC />} />
          {/* <Route path="/campaigns" element={<DigitalCampaigns />} /> */}
        </Routes>
      </BrowserRouter>
    </ReactLenis>
  );
};
export default App;