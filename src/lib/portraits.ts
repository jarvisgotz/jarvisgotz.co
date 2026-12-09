
export type PortraitItem = {
  id: string;
  slug: string;
  src: string;
  title: string;
  caption: string;
  aspect: "vertical" | "square";
  /** Stretch this tile across every column but the first on wide screens. */
  wide?: boolean;
  /** Set when the image has a transparent background, so the card shows the page colour behind it. */
  transparent?: boolean;
  /** When set, the home tile crossfades between these pictures instead of showing one. */
  tileImages?: string[];
  /** How long each picture holds in the rotating tile. */
  tileInterval?: number;
  /** How long the tile's first picture holds, so tiles on one page change at different beats. */
  tileDelay?: number;
  /** Adds a bold "• project" to the home tile's title, marking a full breakdown page. */
  breakdown?: boolean;
  /** When set, the card opens its own project page instead of the full-screen view. */
  project?: {
    description: string;
    gallery: { src: string; caption: string }[];
    /** Small supporting photos, excluded from the home tile rotation. */
    miniGallery?: {
      src: string;
      alt: string;
      width: number;
      height: number;
      /** Optional looping clip played in place of the still image. */
      video?: string;
      /** In the flow layout: this photo's size and placement on the six-column canvas. */
      flowClass?: string;
    }[];
    /** A paragraph shown directly above the mini photos, sharing their width. */
    miniGalleryNote?: string;
    /** How many mini photos sit in one row; the rest continue underneath. */
    miniGalleryColumns?: 2 | 3;
    /** "flow" stacks the mini photos at their own shapes in staggered columns. */
    miniGalleryLayout?: "grid" | "flow";
    /** Display the project gallery as one auto-playing slideshow. */
    slideshow?: boolean;
    /** Pair tall photos and let wide photos span the full gallery width. */
    layout?: "mosaic";
    /** Show the pictures at this share of the frame, for photos that go soft when enlarged. */
    maxWidth?: number;
  };
};

export const portraitIntro = {
  heading: "on canvas",
  lead: "commissioned portraits, painted from life and memory. each piece is built to hold the sitter — their posture, light, and quietest expression.",
};

const chaseImages = [
  "/portraits/chase/chase3.webp",
  "/portraits/chase/chase1.webp",
  "/portraits/chase/chase2.webp",
];
const joshua1Images = [
  "/portraits/joshua-1/round.webp",
  "/portraits/joshua-1/round-progress.webp",
];
const clandestinoImages = [1, 2, 3, 4].map(
  (n) => `/portraits/clandestino-bali/clandestino-0${n}.webp`,
);
const clandestinoTileImages = [
  clandestinoImages[2],
  clandestinoImages[3],
  clandestinoImages[0],
  clandestinoImages[1],
].filter((src): src is string => Boolean(src));

export const portraitItems: PortraitItem[] = [
  {
    id: "portrait-04",
    slug: "joshua-3",
    src: "/portraits/joshua-3/aligned/blueboy-final.jpg",
    title: "joshua 3",
    caption: "acrylic on wood, 2026",
    aspect: "vertical",
    tileImages: [
      "/portraits/joshua-3/aligned/blueboy-final.jpg",
      "/portraits/joshua-3/aligned/blueboy-01.jpg",
    ],
    tileDelay: 2400,
    tileInterval: 4800,
    project: {
      description: "",
      slideshow: true,
      gallery: [
        { src: "/portraits/joshua-3/aligned/blueboy-01.jpg", caption: "work in progress 1" },
        { src: "/portraits/joshua-3/aligned/blueboy-02.jpg", caption: "work in progress 2" },
        { src: "/portraits/joshua-3/aligned/blueboy-03.jpg", caption: "work in progress 3" },
        { src: "/portraits/joshua-3/aligned/blueboy-04.jpg", caption: "work in progress 4" },
        { src: "/portraits/joshua-3/aligned/blueboy-05.jpg", caption: "work in progress 5" },
        { src: "/portraits/joshua-3/aligned/blueboy-final.jpg", caption: "work in progress 6" },
      ],
    },
  },
  {
    id: "portrait-01",
    slug: "nursery-bunnies",
    breakdown: true,
    src: "/portraits/nursery-bunnies.jpg",
    title: "nursery bunnies",
    caption: "acrylic, 2026",
    aspect: "vertical",
    wide: true,
    project: {
      description: "",
      gallery: [
        { src: "/portraits/nursery-bunnies.jpg", caption: "" },
      ],
      miniGalleryLayout: "flow",
      miniGallery: [
        { src: "/portraits/bunnies-prep/prep-wall-full.webp", alt: "the bare nursery wall with sketches pinned up", width: 600, height: 800, flowClass: "col-start-1 col-span-4" },
        { src: "/portraits/bunnies-prep/prep-design-full.webp", alt: "the design for the main wall", width: 800, height: 450, flowClass: "col-start-5 col-span-2 self-center" },
        { src: "/portraits/bunnies-prep/prep-blocking-full.webp", alt: "the bunnies blocked in on the wall", width: 600, height: 800, flowClass: "col-start-2 col-span-2" },
        { src: "/portraits/bunnies-prep/prep-colour-full.webp", alt: "colour going into the bunnies", width: 600, height: 800, flowClass: "col-start-4 col-span-3 mt-10 md:mt-20" },
        { src: "/portraits/bunnies-prep/prep-detail-full.webp", alt: "a close-up of a painted bunny", width: 600, height: 800, flowClass: "col-start-1 col-span-3 mt-4" },
        { src: "/portraits/bunnies-prep/prep-clouds-full.webp", alt: "the bunnies with their clouds", width: 600, height: 800, flowClass: "col-start-5 col-span-2 self-end" },
        { src: "/portraits/bunnies-prep/prep-room-full.webp", alt: "the finished wall above the cot", width: 600, height: 800, flowClass: "col-start-2 col-span-5 mt-4 md:mt-8" },
      ],
    },
  },
  {
    id: "portrait-02",
    slug: "joshua-1",
    src: joshua1Images[0] ?? "/portraits/joshua-1/round.webp",
    title: "joshua 1",
    caption: "acrylic on canvas, 2025",
    aspect: "square",
    transparent: true,
    tileImages: joshua1Images,
    tileDelay: 1000,
    tileInterval: 3000,
    project: {
      description: "",
      slideshow: true,
      maxWidth: 100,
      gallery: joshua1Images.map((src) => ({ src, caption: "" })),
    },
  },
  {
    id: "portrait-05",
    slug: "doorway-robin",
    src: "/portraits/doorway-robin.jpg",
    title: "doorway robin",
    caption: "acrylic, 2026",
    aspect: "vertical",
    project: {
      description: "",
      gallery: [{ src: "/portraits/doorway-robin.jpg", caption: "" }],
    },
  },
  {
    id: "portrait-10",
    slug: "chapter-one",
    src: "/portraits/chapter-one.webp",
    title: "chapter one",
    caption: "acrylic on canvas, 2024",
    aspect: "square",
    project: {
      description: "",
      gallery: [{ src: "/portraits/chapter-one.webp", caption: "" }],
    },
  },
  {
    id: "portrait-07",
    slug: "marlise",
    breakdown: true,
    src: "/portraits/marlise.webp",
    title: "marlise",
    caption: "acrylic on canvas, 2026",
    aspect: "square",
    project: {
      description: "",
      miniGalleryNote:
        "this commission called for a custom canvas size of 35x35 inches. after cutting the wood, assembling the frame, stretching, priming, and sanding the canvas, i was ready to get started.",
      miniGalleryColumns: 3,
      miniGallery: [
        {
          src: "/portraits/marlise-prep/prep-tools.webp",
          alt: "the wooden frame and clamps on the table before the canvas",
          width: 512,
          height: 512,
        },
        {
          src: "/portraits/marlise-prep/prep-canvas.webp",
          alt: "the freshly primed canvas resting on the table",
          width: 540,
          height: 540,
        },
        {
          src: "/portraits/marlise-prep/prep-underdrawing.webp",
          alt: "the underdrawing on the black canvas",
          width: 600,
          height: 600,
        },
        {
          src: "/portraits/marlise-prep/prep-easel.webp",
          alt: "the leopard painting on the easel with palettes and brushes in front",
          width: 600,
          height: 600,
        },
        {
          src: "/portraits/marlise-prep/prep-brushwork.webp",
          video: "/portraits/marlise-prep/prep-brushwork.mp4",
          alt: "the painting in progress, brushwork on the leopard's muzzle",
          width: 576,
          height: 576,
        },
        {
          src: "/portraits/marlise-prep/prep-hand.webp",
          alt: "the painted leopard face with a hand resting on it for scale",
          width: 600,
          height: 600,
        },
      ],
      gallery: [
        { src: "/portraits/marlise.webp", caption: "" },
      ],
    },
  },
  {
    id: "portrait-09",
    slug: "clandestino-bali",
    breakdown: true,
    src: clandestinoTileImages[0] ?? "/portraits/clandestino-bali/clandestino-03.webp",
    title: "clandestino bali",
    caption: "mural, 2024",
    aspect: "square",
    tileImages: clandestinoTileImages,
    tileDelay: 3400,
    tileInterval: 3000,
    project: {
      description: "",
      layout: "mosaic",
      gallery: clandestinoImages.map((src) => ({ src, caption: "" })),
      miniGalleryNote:
        "i was lucky enough to get to spend two weeks at cladestino in canggu, indonesia, painting, socialising, and drinking beer by the pool. the wall was just to the right of the bar and needed quite a lot of preparation before i could start, then i worked with the owners on the design. we took patterns and shapes from around the property - the pink plaster at the entrance, the bird of paradise plants across the garden, and the geometric tiles in the rooms.",
      miniGallery: [
        { src: "/portraits/clandestino-bali/clandestino-evening.webp", alt: "an evening at clandestino bali", width: 800, height: 800 },
        { src: "/portraits/clandestino-bali/clandestino-dog.webp", alt: "a dog in front of the clandestino mural", width: 800, height: 800 },
        { src: "/portraits/clandestino-bali/clandestino-terrace.webp", alt: "the terrace at clandestino bali", width: 800, height: 600 },
      ],
    },
  },
  {
    id: "portrait-08",
    slug: "chase",
    src: chaseImages[0] ?? "/portraits/chase/chase3.webp",
    title: "chase",
    caption: "acrylic on canvas, 2026",
    aspect: "square",
    tileImages: chaseImages,
    tileDelay: 2200,
    tileInterval: 3000,
    project: {
      description: "",
      maxWidth: 76,
      slideshow: true,
      gallery: chaseImages.map((src) => ({ src, caption: "" })),
    },
  },
];

/** Accept previous numeric IDs for existing bookmarks, but link using stable names. */
export function findPortrait(address: string) {
  return portraitItems.find((item) => item.slug === address || item.id === address);
}
