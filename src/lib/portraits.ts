import marliseAsset from "@/assets/marlise.webp.asset.json";
import chaseAsset from "@/assets/chase.webp.asset.json";

export type PortraitItem = {
  id: string;
  slug: string;
  src: string;
  title: string;
  caption: string;
  aspect: "vertical" | "square";
  /** When set, the card opens its own project page instead of the full-screen view. */
  project?: {
    description: string;
    gallery: { src: string; caption: string }[];
    /** Display the project gallery as one auto-playing slideshow. */
    slideshow?: boolean;
  };
};

export const portraitIntro = {
  heading: "on canvas",
  lead: "commissioned portraits, painted from life and memory. each piece is built to hold the sitter — their posture, light, and quietest expression.",
};

export const portraitItems: PortraitItem[] = [
  {
    id: "portrait-04",
    slug: "joshua-3",
    src: "/portraits/joshua-3/aligned/blueboy-final.jpg",
    title: "joshua 3",
    caption: "acrylic on wood, 2026",
    aspect: "vertical",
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
    src: "/portraits/nursery-bunnies.jpg",
    title: "nursery bunnies",
    caption: "acrylic, 2026",
    aspect: "vertical",
    project: {
      description: "",
      gallery: [
        { src: "/portraits/nursery-bunnies.jpg", caption: "the finished wall" },
      ],
    },
  },
  {
    id: "portrait-02",
    slug: "joshua-1",
    src: "/portraits/joshua-1.jpg",
    title: "joshua 1",
    caption: "acrylic on canvas, 2025",
    aspect: "square",
    project: {
      description: "",
      gallery: [
        { src: "/portraits/joshua-1/round.webp", caption: "the finished canvas" },
      ],
    },
  },
  {
    id: "portrait-07",
    slug: "marlise",
    src: marliseAsset.url,
    title: "marlise",
    caption: "acrylic on canvas, 2026",
    aspect: "square",
    project: {
      description: "",
      gallery: [
        { src: marliseAsset.url, caption: "" },
      ],
    },
  },
  {
    id: "portrait-03",
    slug: "terracotta-self",
    src: "/portraits/dummy-03.jpg",
    title: "terracotta self",
    caption: "oil on canvas, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-08",
    slug: "chase",
    src: chaseAsset.url,
    title: "chase",
    caption: "acrylic on canvas, 2026",
    aspect: "square",
  },
  {
    id: "portrait-05",
    slug: "doorway-robin",
    src: "/portraits/doorway-robin.jpg",
    title: "doorway robin",
    caption: "acrylic, 2026",
    aspect: "vertical",
  },
  {
    id: "portrait-06",
    slug: "dusty-rose",
    src: "/portraits/dummy-06.jpg",
    title: "dusty rose",
    caption: "oil on panel, 2024",
    aspect: "square",
  },
];

/** Accept previous numeric IDs for existing bookmarks, but link using stable names. */
export function findPortrait(address: string) {
  return portraitItems.find((item) => item.slug === address || item.id === address);
}
