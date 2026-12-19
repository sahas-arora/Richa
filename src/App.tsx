import { useEffect, useState } from "react";
import { Home } from "./pages/Home";
import { Splash } from "./pages/Splash";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Profile } from "./pages/Profile/Profile";
import { Contact } from "./pages/Contact";
import { Articles } from "./pages/Articles";

import { ReactLenis } from "lenis/react";
import { Navigation } from "./components/Navigation";
import { Appearances } from "./pages/appearances/Appearances";
import { Book } from "./pages/book/Book";
import { Services } from "./pages/services/Services";
import FooterNew from "./components/FooterNew";
import SiteFooter from "./components/SiteFooter";
import { ScrollToTop } from "./components/ScrollToTop";

import "./sass/main.scss";
import useWindowDimensions from "./hooks/useWindowDimensions";
import { Testimonials } from "./pages/testimonials/Testimonials";
import { GalleryPage } from "./pages/Gallery/GalleryPage";
import { Helmet } from "react-helmet-async";

// Pages already rebuilt to the new wireframes get the new footer.
// Add a page's path here when it is upgraded. The homepage has no footer.
const UPGRADED_PAGES = ["/profile", "/articles", "/services", "/appearances", "/testimonials", "/book", "/contact", "/gallery"];

const PageFooter = () => {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return null;
  return UPGRADED_PAGES.includes(path) ? <SiteFooter /> : <FooterNew />;
};

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(true);
  const { width } = useWindowDimensions();

  useEffect(() => {
    if (window.location.pathname !== "/") {
      setShowSplash(false);
      return;
    }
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
          <ScrollToTop />
          <Navigation showSplash={showSplash} />
          <Routes>
            <Route
              path="/"
              element={showSplash ? <Splash showSplash={showSplash} /> : <Home />}
            />
            <Route path="/profile" element={
              <>
                <Helmet>
                  <title>Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                  <meta name="description" content="Discover the story of Richa Goyal Sikri — a travel writer and gemologist with over two decades of experience in storytelling, jewellery and experiential journeys." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/profile" />
                </Helmet>
                <Profile />
              </>
            } />
            <Route path="/contact" element={
              <>
                <Helmet>
                  <title>Contact Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                  <meta name="description" content="Get in touch with Richa Goyal Sikri for digital campaigns, articles, creative writing, masterclasses and panels." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/contact" />
                </Helmet>
                <Contact />
              </>
            } />
            <Route path="/appearances" element={
              <>
                <Helmet>
                  <title>Appearances | Richa Goyal Sikri | Talks, Panels, Masterclasses and Conversations</title>
                  <meta name="description" content="Talks, panels, masterclasses and conversations by Richa Goyal Sikri on gemstones, diamonds and jewellery, from Geneva to Doha to Singapore." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/appearances" />
                </Helmet>
                <Appearances />
              </>
            } />
            <Route
              path="/articles"
              element={
                <>
                  <Helmet>
                    <title>Articles published by Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                    <meta name="description" content="Discover Richa Goyal Sikri's published articles." />
                    <meta property="og:url" content="https://www.richagoyalsikri.com/articles" />
                  </Helmet>
                  <Articles />
                </>
              }
            />
            <Route
              path="/testimonials"
              element={
                <>
                  <Helmet>
                    <title>Testimonials for Richa Goyal Sikri</title>
                    <meta name="description" content="Discover stories and feedback from people who've worked with Richa Goyal Sikri — celebrating creativity, connection, and meaningful collaborations." />
                    <meta property="og:url" content="https://www.richagoyalsikri.com/testimonials" />
                  </Helmet>
                  <Testimonials />
                </>
              }
            />
            <Route path="/gallery" element={
              <>
                <Helmet>
                  <title>Gallery | Richa Goyal Sikri | Stones, Jewels and In the Field</title>
                  <meta name="description" content="A visual notebook of stones, jewels and moments from Richa Goyal Sikri's work as a writer, gemologist and author." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/gallery" />
                </Helmet>
                <GalleryPage />
              </>
            } />
            <Route path="/book" element={
              <>
                <Helmet>
                  <title>No Stone Unturned by Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                  <meta
                    name="description"
                    content="Explore No Stone Unturned — the latest book by Richa Goyal Sikri, blending travel, gems, and human stories into a journey of discovery and reflection."
                  />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/book" />
                </Helmet>
                <Book />
              </>
            } />
            <Route path="/services" element={
              <>
                <Helmet>
                  <title>Services by Richa Goyal Sikri | Digital Campaigns, Articles, Creative Writing, Masterclasses & Speaking</title>
                  <meta
                    name="description"
                    content="Explore services by Richa Goyal Sikri, including digital campaigns, articles, creative writing, masterclasses and panel speaking. With deep expertise in gems and jewellery, Richa brings research-driven storytelling, industry insight and world-class communication to every project."
                  />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/services" />
                </Helmet>
                <Services />
              </>
            } />

          </Routes>
          {!showSplash ? <PageFooter /> : null}
        </ReactLenis>
        :
        <>
          <ScrollToTop />
          <Navigation showSplash={showSplash} />
          <Routes>
            <Route
              path="/"
              element={showSplash ? <Splash showSplash={showSplash} /> : <Home />}
            />
            <Route path="/profile" element={
              <>
                <Helmet>
                  <title>Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                  <meta name="description" content="Discover the story of Richa Goyal Sikri — a travel writer and gemologist with over two decades of experience in storytelling, jewellery and experiential journeys." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/profile" />
                </Helmet>
                <Profile />
              </>
            } />
            <Route path="/contact" element={
              <>
                <Helmet>
                  <title>Contact Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                  <meta name="description" content="Get in touch with Richa Goyal Sikri for digital campaigns, articles, creative writing, masterclasses and panels." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/contact" />
                </Helmet>
                <Contact />
              </>
            } />
            <Route path="/appearances" element={
              <>
                <Helmet>
                  <title>Appearances | Richa Goyal Sikri | Talks, Panels, Masterclasses and Conversations</title>
                  <meta name="description" content="Talks, panels, masterclasses and conversations by Richa Goyal Sikri on gemstones, diamonds and jewellery, from Geneva to Doha to Singapore." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/appearances" />
                </Helmet>
                <Appearances />
              </>
            } />
            <Route
              path="/articles"
              element={
                <>
                  <Helmet>
                    <title>Articles published by Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                    <meta name="description" content="Discover Richa Goyal Sikri's published articles." />
                    <meta property="og:url" content="https://www.richagoyalsikri.com/articles" />
                  </Helmet>
                  <Articles />
                </>
              }
            />
            <Route
              path="/testimonials"
              element={
                <>
                  <Helmet>
                    <title>Testimonials for Richa Goyal Sikri</title>
                    <meta name="description" content="Discover stories and feedback from people who've worked with Richa Goyal Sikri — celebrating creativity, connection, and meaningful collaborations." />
                    <meta property="og:url" content="https://www.richagoyalsikri.com/testimonials" />
                  </Helmet>
                  <Testimonials />
                </>
              }
            />
            <Route path="/gallery" element={
              <>
                <Helmet>
                  <title>Gallery | Richa Goyal Sikri | Stones, Jewels and In the Field</title>
                  <meta name="description" content="A visual notebook of stones, jewels and moments from Richa Goyal Sikri's work as a writer, gemologist and author." />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/gallery" />
                </Helmet>
                <GalleryPage />
              </>
            } />
            <Route path="/book" element={
              <>
                <Helmet>
                  <title>No Stone Unturned by Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
                  <meta
                    name="description"
                    content="Explore No Stone Unturned — the latest book by Richa Goyal Sikri, blending travel, gems, and human stories into a journey of discovery and reflection."
                  />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/book" />
                </Helmet>
                <Book />
              </>
            } />
            <Route path="/services" element={
              <>
                <Helmet>
                  <title>Services by Richa Goyal Sikri | Digital Campaigns, Articles, Creative Writing, Masterclasses & Speaking</title>
                  <meta
                    name="description"
                    content="Explore services by Richa Goyal Sikri, including digital campaigns, articles, creative writing, masterclasses and panel speaking. With deep expertise in gems and jewellery, Richa brings research-driven storytelling, industry insight and world-class communication to every project."
                  />
                  <meta property="og:url" content="https://www.richagoyalsikri.com/services" />
                </Helmet>
                <Services />
              </>
            } />

          </Routes>
          {!showSplash ? <PageFooter /> : null}
        </>
      }
    </BrowserRouter>
  );
};
export default App;