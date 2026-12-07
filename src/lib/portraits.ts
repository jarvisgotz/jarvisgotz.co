import nurseryBunnies from "@/assets/nursery_bunnies.jpg.asset.json";
import joshua3 from "@/assets/joshua-3.jpg.asset.json";
import joshua1 from "@/assets/joshua-1.jpeg.asset.json";

export type PortraitItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: "vertical" | "square";
  /** When set, the card opens its own project page instead of the full-screen view. */
  project?: {
    description: string;
    gallery: { src: string; caption: string }[];
  };
};

export const portraitIntro = {
  heading: "on canvas",
  lead: "commissioned portraits, painted from life and memory. each piece is built to hold the sitter — their posture, light, and quietest expression.",
};

export const portraitItems: PortraitItem[] = [
  {
    id: "portrait-01",
    src: nurseryBunnies.url,
    title: "nursery bunnies",
    caption: "acrylic, 2026",
    aspect: "vertical",
    project: {
      description:
        "a soft, dreamlike nursery wall: three bunnies drifting between clouds, painted by hand in warm creams and dusky pinks to keep the room calm and light.",
      gallery: [
        { src: nurseryBunnies.url, caption: "the finished wall" },
      ],
    },
  },
  {
    id: "portrait-02",
    src: joshua1.url,
    title: "joshua 1",
    caption: "acrylic on canvas, 2025",
    aspect: "square",
  },
  {
    id: "portrait-03",
    src: "/portraits/dummy-03.jpg",
    title: "terracotta self",
    caption: "oil on canvas, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-04",
    src: joshua3.url,
    title: "joshua 3",
    caption: "acrylic on wood, 2026",
    aspect: "vertical",
  },
  {
    id: "portrait-05",
    src: "/portraits/dummy-05.jpg",
    title: "sage profile",
    caption: "charcoal and oil, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-06",
    src: "/portraits/dummy-06.jpg",
    title: "dusty rose",
    caption: "oil on panel, 2024",
    aspect: "square",
  },
];
