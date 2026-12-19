// Gallery page data. Order, chapters and desktop spans come from
// _handoff/wireframes/Gallery.dc.html (see _handoff/GALLERY-NOTES.md).
// Gem colours are interleaved on purpose: keep the order.
// span = [column, columnSpan, row, rowSpan] on the 4-column desktop grid.

type Span = [number, number, number, number];
export type GalleryTile = { n: number; file: string; desk: Span };
export type GalleryChapter = {
  id: string;
  label: string;
  title: string;
  text: string;
  tiles: GalleryTile[];
};

const t = (n: number, file: string, desk: Span): GalleryTile => ({ n, file, desk });

export const galleryChapters: GalleryChapter[] = [
  {
    id: "stones",
    label: "CHAPTER I",
    title: "STONES",
    text: "Rough and cut — on the page, in the hand, under the loupe.",
    tiles: [
      t(1, "g42", [1, 1, 1, 3]),
      t(2, "g07", [1, 1, 4, 1]),
      t(3, "g18", [2, 1, 1, 4]),
      t(4, "g31", [3, 1, 1, 3]),
      t(5, "g03", [3, 1, 4, 1]),
      t(6, "g27", [4, 1, 1, 1]),
      t(7, "g57", [4, 1, 2, 3]),
      t(8, "g13", [1, 2, 5, 2]),
      t(9, "g21", [3, 1, 5, 2]),
      t(10, "g48", [4, 1, 5, 1]),
      t(11, "g58", [4, 1, 6, 1]),
      t(12, "g34", [1, 1, 7, 2]),
      t(13, "g36", [2, 2, 7, 2]),
      t(14, "g52", [4, 1, 7, 2]),
      t(15, "g04", [1, 1, 9, 2]),
      t(16, "g32", [2, 3, 9, 2]),
      t(17, "g14", [1, 2, 11, 2]),
      t(18, "g09", [3, 1, 11, 2]),
      t(19, "g51", [4, 1, 11, 1]),
      t(20, "g10", [4, 1, 12, 1]),
      t(21, "g22", [1, 2, 13, 2]),
      t(22, "g63", [3, 2, 13, 2]),
    ],
  },
  {
    id: "jewels",
    label: "CHAPTER II",
    title: "JEWELS",
    text: "High jewellery, heirlooms and the hands that make them.",
    tiles: [
      t(23, "g06", [1, 2, 1, 2]),
      t(24, "g37", [3, 1, 1, 2]),
      t(25, "g05", [4, 1, 1, 1]),
      t(26, "g24", [4, 1, 2, 1]),
      t(27, "g29", [1, 1, 3, 2]),
      t(28, "g49", [2, 2, 3, 2]),
      t(29, "g44", [4, 1, 3, 2]),
      t(30, "g17", [1, 1, 5, 3]),
      t(31, "g20", [1, 1, 8, 1]),
      t(32, "g53", [2, 1, 5, 4]),
      t(33, "g41", [3, 1, 5, 3]),
      t(34, "g40", [3, 1, 8, 1]),
      t(35, "g23", [4, 1, 5, 1]),
      t(36, "g30", [4, 1, 6, 3]),
      t(37, "g54", [1, 2, 9, 2]),
      t(38, "g25", [3, 1, 9, 1]),
      t(39, "g38", [4, 1, 9, 1]),
      t(40, "g59", [3, 1, 10, 1]),
      t(41, "g28", [4, 1, 10, 1]),
      t(42, "g60", [1, 1, 11, 2]),
      t(43, "g33", [2, 3, 11, 2]),
      t(44, "g45", [1, 2, 13, 2]),
      t(45, "g46", [3, 1, 13, 2]),
      t(46, "g62", [4, 1, 13, 1]),
      t(47, "g43", [4, 1, 14, 1]),
    ],
  },
  {
    id: "in-the-field",
    label: "CHAPTER III",
    title: "IN THE FIELD",
    text: "Mines, labs, salons and conversations.",
    tiles: [
      t(48, "g55", [1, 2, 1, 2]),
      t(49, "g39", [3, 1, 1, 2]),
      t(50, "g56", [4, 1, 1, 2]),
      t(51, "g47", [1, 2, 3, 2]),
      t(52, "g35", [3, 2, 3, 2]),
    ],
  },
];

// iPad + phone: the 2-column pattern from GalleryTablet / GalleryPhone.
// Tile i of every chapter uses entry i.
export const gallerySmallSpans: Span[] = [
  [1, 1, 1, 3], [2, 1, 1, 1], [2, 1, 2, 2], [1, 1, 4, 2], [2, 1, 4, 2],
  [1, 2, 6, 2], [1, 1, 8, 1], [1, 1, 9, 2], [2, 1, 8, 3], [1, 1, 11, 2],
  [2, 1, 11, 2], [1, 1, 13, 3], [2, 1, 13, 1], [2, 1, 14, 2], [1, 1, 16, 2],
  [2, 1, 16, 2], [1, 2, 18, 2], [1, 1, 20, 1], [1, 1, 21, 2], [2, 1, 20, 3],
  [1, 1, 23, 2], [2, 1, 23, 2], [1, 1, 25, 3], [2, 1, 25, 1], [2, 1, 26, 2],
];
