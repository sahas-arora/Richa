import type { ReactNode } from "react";

import introDC from "../assets/images/services/v2/intro-digital-campaigns.webp";
import introArticles from "../assets/images/services/v2/intro-articles-iceberg-gem.webp";
import introWriting from "../assets/images/services/v2/intro-creative-writing.webp";
import introMaster from "../assets/images/services/v2/intro-masterclasses.webp";
import introPanels from "../assets/images/services/v2/intro-panels.webp";

import dcVca from "../assets/images/services/v2/cards/dc-vca-minaudiere.webp";
import dcRapaport from "../assets/images/services/v2/cards/dc-rapaport-interview.webp";
import dcMuseum from "../assets/images/services/v2/cards/dc-museum-islamic-art.webp";
import dcAstaGuru from "../assets/images/services/v2/cards/dc-astaguru.webp";
import dcKvGems from "../assets/images/services/v2/cards/dc-kv-gems-spinel.webp";
import dcEmeralds from "../assets/images/services/v2/cards/dc-emeralds-brazil.webp";
import dcBangkok from "../assets/images/services/v2/cards/dc-bangkok-gem-show.webp";

import cwKvSeries from "../assets/images/services/v2/cards/cw-kv-series.webp";
import cwRubies from "../assets/images/services/v2/cards/cw-unheated-rubies.webp";
import cwBook from "../assets/images/services/v2/cards/cw-no-stone-unturned.webp";
import cwColored from "../assets/images/services/v2/cards/cw-colored-gems.webp";

import pneCutting from "../assets/images/services/v2/cards/pne-gemstone-cutting.webp";
import pneIndian from "../assets/images/services/v2/cards/pne-indian-jewellery.webp";
import pneMining from "../assets/images/services/v2/cards/pne-gem-mining.webp";
import pneOrigins from "../assets/images/services/v2/cards/pne-ancient-origins.webp";

// Services page content (upgrade). Copy and links are carried over from the
// live page (src/data/services.tsx + src/pages/services/*), laid out per
// _handoff/wireframes/Services*.dc.html.

export type ServiceCard = {
  publisher: string;
  label: string;
  link: string;
  img: string;
};

export type Service = {
  slug: string;
  tab: string;
  eyebrow: string;
  heading: string;
  img: string;
  intro: string;
  /** The button under the intro paragraph */
  cta: { label: string; href: string; external?: boolean };
  quote: { text: ReactNode; name: string; role: string };
  cardsHeading?: string;
  cardsMore?: string;
  cards?: ServiceCard[];
  outro?: { heading?: string; text: string };
};

export const PROCESS_STEPS = [
  "Consultative Session",
  "Conceptualisation of campaign",
  "Shoot - photo and video undertaken by Richa",
  "Editing, Recording & Reviewing",
  "Publishing",
];

export const ARTICLE_CATEGORIES = ["Diamonds", "Gemstones", "Jewellery", "No Stone Unturned", "Watches"];

const CONTACT = { label: "GET IN TOUCH", href: "/contact" };

export const SERVICES: Service[] = [
  {
    slug: "digital-campaigns",
    tab: "DIGITAL CAMPAIGNS",
    eyebrow: "CAMPAIGNS",
    heading: "DIGITAL CAMPAIGNS",
    img: introDC,
    intro:
      "Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen and a deep-rooted passion for the gem and jewellery industry. Armed with a Bachelor's degree in Commerce, an MBA, and specialized training from the Gemological Institute of America (GIA), she combines business strategy with captivating storytelling to craft impactful digital campaigns.",
    // Scrolls down to the campaign cards on this page
    cta: { label: "EXPLORE DIGITAL CAMPAIGNS", href: "#cards" },
    quote: {
      text: "Richa's storytelling campaigns for our show have been both imaginative and impactful, capturing the essence of our exhibitors and the spirit of the event. Her features on our jewels further showcase her deep appreciation for the artistry in our field.",
      name: "RONNY TOTAH",
      role: "CO-FOUNDER, GEMGENÈVE",
    },
    cardsHeading: "Explore Richa's Digital Campaigns",
    cardsMore: "EXPLORE MORE",
    cards: [
      { publisher: "GemGenève", label: "Minaudière by Van Cleef & Arpels", link: "https://www.instagram.com/reel/DJj4rXePvB6/?igsh=enZweHRicXh4MGY3", img: dcVca },
      { publisher: "Rapaport", label: "Exclusive Interview with Martin Rapaport", link: "https://www.instagram.com/reel/DIjWm6evaYf/?igsh=dXA2aXdlZjMwZnJk", img: dcRapaport },
      { publisher: "Museum of Islamic Art", label: "Maharaja of Patiala - Maharaja Sir Bhupinder Singh's collection", link: "https://www.instagram.com/reel/DH1CJERPY6_/?igsh=MTczNzkzb3Fnazljcg%3D%3D", img: dcMuseum },
      { publisher: "AstaGuru Auction House", label: "An Auction Preview", link: "https://www.instagram.com/reel/DBOiG_evmEf/?igsh=N2R4d3o0c3pmMzU4", img: dcAstaGuru },
      { publisher: "KV Gems", label: "Cobalt Blue Spinel from Vietnam", link: "https://www.instagram.com/reel/DAP7sNcPXym/?igsh=OXdzeHFlOWZvZ2Zs", img: dcKvGems },
      { publisher: "GemGenève", label: "Emeralds from Brazil", link: "https://www.instagram.com/reel/C6vNQWRI867/?igsh=MTloa3E3N3ZlZTdjcA%3D%3D", img: dcEmeralds },
      { publisher: "Bangkok Gems & Jewelry Fair", label: "Bangkok Gems & Jewelry Show", link: "https://www.instagram.com/reel/C3sqfpLRn8x/?igsh=eXN2dWpvaDNrbmsx", img: dcBangkok },
    ],
  },
  {
    slug: "articles",
    tab: "ARTICLES",
    eyebrow: "ARTICLES",
    heading: "ARTICLES",
    img: introArticles,
    intro:
      "Richa Goyal Sikri is an acclaimed journalist specializing in gemstones, diamonds, and jewellery. With a journey that began in 2014 through curated mine-to-market experiences and formal education in colored gemstones from GIA, she has become a trusted voice in the industry. Her work has been featured in prestigious publications such as Harper's Bazaar, Vogue, ELLE, Robb Report, Natural Diamond Council, India Today, and RAPAPORT magazine. Richa is celebrated for her ability to blend meticulous research with compelling narratives, making complex topics both accessible and inspiring.",
    // Scrolls down to the "Explore all articles" links (Ankita, 19 Dec 2026)
    cta: { label: "EXPLORE ALL", href: "#all-articles" },
    quote: {
      text: "Collaborating with Richa Goyal Sikri has been a true pleasure. Working with her on stories and watching them come to life is always rewarding. Her immense knowledge of gems and jewellery, combined with her authentic voice, ensures every piece carries depth and distinction. Richa consistently brings something new and exciting to the table, offering our readers perspectives that are both informed and inspiring.",
      name: "RASNA BHASIN",
      role: "EDITOR, HARPER'S BAZAAR INDIA",
    },
  },
  {
    slug: "creative-writing",
    tab: "CREATIVE WRITING",
    eyebrow: "CREATIVE WRITING",
    heading: "CREATIVE WRITING",
    img: introWriting,
    intro:
      "Richa Goyal Sikri is a distinguished creative writer, journalist, gemologist and author, celebrated for her ability to weave intricate narratives that captivate and inform. With a rich background in the gems and jewellery sector, she brings a unique blend of industry expertise and storytelling prowess to her writing. Her work has graced the pages of esteemed publications such as Harper's Bazaar, ELLE, Robb Report, and Vogue, where she delves into the artistry and heritage of fine jewellery.",
    cta: { label: "EXPLORE MORE", href: "#cards" },
    quote: {
      text: "I have had the pleasure of knowing Richa since 2016 and, over the years, I've witnessed her evolution into one of the most thoughtful and influential voices in the world of gemstones and jewellery. Richa possesses that rare ability to unearth the soul of a story, capturing not just facts, but the essential spirit of the people, places and principles that shape our industry.",
      name: "SEAN GILBERTSON",
      role: "CEO, GEMFIELDS",
    },
    cardsHeading: "Her portfolio of creative writing assignments includes:",
    cardsMore: "READ MORE",
    cards: [
      { publisher: "KVGems", label: "Series of articles written for the website of the gem specialist KV Gems", link: "https://www.kvgems.com/the-quiet-artistry-of-cut-inside-the-world-of-kv-gems/", img: cwKvSeries },
      { publisher: "KVGems", label: "Are unheated rubies worth the premium?", link: "https://www.kvgems.com/are-unheated-rubies-worth-the-premium/", img: cwRubies },
      { publisher: "GEMFIELDS", label: "New book explores real-life gemstone adventures", link: "https://gemfields.com/journals/new-book-explores-real-life-african-gem-adventures-from-the-past-60-years/", img: cwBook },
      { publisher: "Rapaport Magazine", label: "Colored gem stones", link: "https://rapaport.com/magazine-article/why-its-a-buyers-market-for-diamonds-and-colored-gems/", img: cwColored },
    ],
    outro: {
      text: "Every jewel has a story. The right words can make it shimmer long after the showcase lights dim. Richa Goyal Sikri works with jewellers, designers, gem and diamond houses, and mining companies to shape those stories - whether it's for websites, brochures, or digital campaigns. The aim? To translate your vision into words that connect with your audience and feel as timeless and authentic as the pieces you create.",
    },
  },
  {
    slug: "masterclasses",
    tab: "MASTERCLASSES",
    eyebrow: "MASTERCLASSES",
    heading: "MASTERCLASSES",
    img: introMaster,
    intro:
      "Richa Goyal Sikri is a renowned expert in the world of gemstones, diamonds, and luxury jewellery, offering an unparalleled depth of knowledge and an engaging teaching style. A gemologist, author, journalist she has a proven track record of delivering insightful and impactful masterclasses for prestigious brands such as Fabergé, Buccellati, The Art Science Museum of Singapore, GemGenève, UltraLuxe Festival Singapore, and the YPO (Young President's Organization) to name a few. Her masterclasses are designed to provide a thorough understanding of the gem and jewellery industry, combining in-depth research, historical context, and practical insights.",
    cta: CONTACT,
    quote: {
      text: "Richa Goyal Sikri conducted five exceptional masterclasses for Fabergé: three for our clients in Singapore in 2018 and two at our London sales conference in 2024. Her deep expertise, engaging storytelling, and ability to connect with diverse audiences left a lasting impression, enriching both our clients' appreciation of gems and our team's knowledge.",
      name: "ANTONY LINDSAY",
      role: "CEO, FABERGÉ",
    },
    outro: {
      heading: "COLLABORATE WITH RICHA",
      text: "Whether you are looking to enhance your knowledge in gemology, learn about diamond grading, or explore the artistry behind high-end jewellery design, Richa's expert-led sessions offer a unique opportunity to learn from one of the best in the field.",
    },
  },
  {
    slug: "panels-and-speaking-engagements",
    tab: "PANELS AND SPEAKING ENGAGEMENTS",
    eyebrow: "PANELS & SPEAKING ENGAGEMENTS",
    heading: "PANELS AND SPEAKING ENGAGEMENTS",
    img: introPanels,
    intro:
      "Richa Goyal Sikri is an accomplished moderator and speaker, known for her expertise in gemstones, diamonds, and the jewellery industry. With years of experience curating and moderating high-profile panel discussions, Richa has lent her voice to some of the most prestigious events in the industry, including the World Emerald Symposium in Colombia, the Congress of the International Colored Stone Association (ICA), the Gübelin Panel on Artificial Intelligence, CIBJO World Jewellery Confederation, GemGèneve, Vogue Singapore Salon, Doha International Diamond, Gemstone Conference and the Gem & Jewellery Export Promotion Council of India (GJEPC), among others. Her ability to bring out meaningful conversations on stage, guide discussions with clarity, and engage audiences with insightful commentary has made her a sought-after speaker at global conferences.",
    cta: { label: "EXPLORE PANELS AND SPEAKING ENGAGEMENTS", href: "#cards" },
    quote: {
      text: (
        <>
          At the inaugural Doha International Diamond and Gemstone Conference in January 2025, Richa
          moderated the panel <em>'Coloured Gemstones and Pearls: New Horizons.'</em> Her session was a
          masterclass in clarity and engagement, weaving together perspectives on mining, value addition,
          marketing, and emerging projects with the finesse of a storyteller. She brought out the best in
          her panellists, creating a dialogue that was both thought-provoking and solutions-oriented.
        </>
      ),
      name: "ALEX POPOV",
      role: "CHAIRMAN DOHA INTERNATIONAL DIAMOND AND GEM CONFERENCE",
    },
    cardsHeading: "Explore her panels and speaking engagements",
    cardsMore: "READ MORE",
    cards: [
      { publisher: "GemGenève", label: "The Art and Science of Gemstone Cutting", link: "https://digital.gemgeneve.com/contenus/the-art-and-science-of-gemstone-cutting/", img: pneCutting },
      { publisher: "GemGenève", label: "Indian Jewellery Culture", link: "https://digital.gemgeneve.com/contenus/indian-jewellery-culture-special-focus-on-polki-kundan-jewellery-2/", img: pneIndian },
      { publisher: "GemGenève", label: "Exploring Gem Mining", link: "https://digital.gemgeneve.com/contenus/exploring-gemstone-mining-sri-lanka-and-zambia/", img: pneMining },
      { publisher: "GemGenève", label: "Gems and Gemmology: ancient origins and tales from the East", link: "https://digital.gemgeneve.com/contenus/gems-and-gemmology-ancient-origins-and-tales-from-the-east/", img: pneOrigins },
    ],
    outro: {
      heading: "COLLABORATE WITH RICHA",
      text: "Whether leading thought-provoking panel discussions or delivering expert insights at international forums, Richa brings both authority and a unique perspective, making her an ideal candidate for any event related to the diamond, gem and jewellery industry.",
    },
  },
];

/** Turns any old or new link hash into a service slug. */
export const slugFromHash = (hash: string): string | undefined => {
  const h = decodeURIComponent(hash.replace("#", "")).toLowerCase().replace("&", "and");
  if (!h) return undefined;
  if (h.startsWith("panels")) return "panels-and-speaking-engagements";
  return SERVICES.find((s) => s.slug === h)?.slug;
};
