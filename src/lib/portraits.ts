export type PortraitItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: "vertical" | "square";
  /** When set, the full-screen page plays these as a slideshow. */
  images?: string[];
};

export const portraitIntro = {
  heading: "on canvas",
  lead: "commissioned portraits, painted from life and memory. each piece is built to hold the sitter — their posture, light, and quietest expression.",
};

export const portraitItems: PortraitItem[] = [
  {
    id: "portrait-01",
    src: "/portraits/dummy-01.jpg",
    title: "nursery bunnies",
    caption: "acrylic, 2026",
    aspect: "vertical",
    // Add slideshow files to public/portraits/nursery-bunnies/ and list them here.
    images: ["/portraits/dummy-01.jpg"],
  },
  {
    id: "portrait-02",
    src: "/portraits/dummy-02.jpg",
    title: "the architect",
    caption: "oil on panel, 2024",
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
    src: "/portraits/dummy-04.jpg",
    title: "blue hour",
    caption: "oil on linen, 2024",
    aspect: "square",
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
