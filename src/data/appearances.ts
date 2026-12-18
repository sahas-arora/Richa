// Appearances page content. Matches the data in
// _handoff/wireframes/Appearances*.dc.html (renderVals).
// Events with `photos` show in "Recent"; the rest are rows in "Earlier".

import tfL from "../assets/images/appearances/tiffany-left.webp";
import tfC from "../assets/images/appearances/tiffany-centre.webp";
import tfR from "../assets/images/appearances/tiffany-right.webp";
import bdL from "../assets/images/appearances/bordier-left.webp";
import bdC from "../assets/images/appearances/bordier-centre.webp";
import bdR from "../assets/images/appearances/bordier-right.webp";
import hkL from "../assets/images/appearances/christies-hk-left.webp";
import hkC from "../assets/images/appearances/christies-hk-centre.webp";
import hkR from "../assets/images/appearances/christies-hk-right.webp";

export type EventType = "TALK" | "PANEL" | "MASTERCLASS" | "BOOK EVENT" | "IN CONVERSATION";

export type Photo = { src: string; pos: string; alt: string };

export type Appearance = {
  type: EventType;
  date: string;
  city: string;
  title: string;
  host: string;
  desc?: string;
  // left, centre (Richa), right
  photos?: [Photo, Photo, Photo];
  link?: string;
  linkLabel?: string;
  // Photos were shot dark: show them without the usual slight dimming.
  bright?: boolean;
};

export const FILTERS = ["All", "Talk", "Panel", "Masterclass", "Book Event", "In Conversation"];

export const UPCOMING = "Next appearance to be announced";

export const APPEARANCES: Appearance[] = [
  {
    type: "TALK",
    date: "24 SEP 2026",
    city: "SINGAPORE",
    title: "Breakfast at Tiffany: From New York to Singapore, How Jewellery Travels Across Cultures",
    host: "Tiffany & Co. × Harper's BAZAAR Singapore — BAZAAR Bite Club",
    photos: [
      { src: tfL, pos: "60% 50%", alt: "Breakfast at Tiffany, Singapore" },
      { src: tfC, pos: "45% 50%", alt: "Richa Goyal Sikri speaking at Breakfast at Tiffany, Singapore" },
      { src: tfR, pos: "55% 50%", alt: "Breakfast at Tiffany, Singapore" },
    ],
    linkLabel: "READ THE ARTICLE · HARPER'S BAZAAR SINGAPORE",
    link: "https://www.harpersbazaar.com.sg/events/bazaar-bite-club-tiffany-co",
  },
  {
    type: "PANEL",
    date: "SEP 2026",
    city: "SINGAPORE",
    title: "Precious Assets",
    host: "Bordier & Cie — private Swiss bank",
    photos: [
      { src: bdL, pos: "52% 50%", alt: "Precious Assets, Bordier & Cie, Singapore" },
      { src: bdC, pos: "50% 50%", alt: "Richa Goyal Sikri on the Precious Assets panel, Singapore" },
      { src: bdR, pos: "25% 50%", alt: "Precious Assets, Bordier & Cie, Singapore" },
    ],
  },
  {
    type: "IN CONVERSATION",
    date: "SEP 2026",
    city: "HONG KONG",
    title: "Christie's Hong Kong with Pen Mané",
    host: "Christie's Hong Kong",
    bright: true,
    // Exact event wording still to come from Richa; shown under the host once added.
    desc: "",
    photos: [
      { src: hkL, pos: "58% 50%", alt: "Christie's Hong Kong with Pen Mané" },
      { src: hkC, pos: "50% 50%", alt: "Richa Goyal Sikri in conversation with Pen Mané at Christie's Hong Kong" },
      { src: hkR, pos: "50% 50%", alt: "Christie's Hong Kong with Pen Mané" },
    ],
    linkLabel: "VIEW ON INSTAGRAM",
    link: "https://www.instagram.com/p/DdqdQEeCXas/",
  },
  {
    type: "IN CONVERSATION",
    date: "18 SEP 2026",
    city: "ONLINE",
    title: "\u201CI am always looking for life in a stone\u201D",
    host: "The Capitalyst",
    link: "https://thecapitalyst.co/luxury-journalist-gemologist-richa-goyal-sikri-i-am-always-looking-for-life-in-a-stone-on-finding-character-beyond-the-surface/",
  },
  {
    type: "PANEL",
    date: "JAN 2025",
    city: "DOHA",
    title: "Coloured Gemstones and Pearls: New Horizons (moderator)",
    host: "Doha International Diamond & Gemstone Conference",
  },
  {
    type: "TALK",
    date: "DATE TBC",
    city: "GENEVA",
    title: "The Art and Science of Gemstone Cutting",
    host: "GemGenève",
    link: "https://digital.gemgeneve.com/contenus/the-art-and-science-of-gemstone-cutting/",
  },
  {
    type: "MASTERCLASS",
    date: "2024",
    city: "LONDON",
    title: "Client masterclasses — sales conference",
    host: "Fabergé",
  },
  {
    type: "BOOK EVENT",
    date: "DATE TBC",
    city: "JAIPUR",
    title: "No Stone Unturned — book signing",
    host: "Gemfields",
    link: "https://gjepc.org/solitaire/gemfields-hosts-book-signing-in-jaipur-for-richa-goyal-sikris-no-stone-unturned/",
  },
];
