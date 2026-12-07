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
    id: "portrait-01",
    src: "/portraits/nursery-bunnies.jpg",
    title: "nursery bunnies",
    caption: "acrylic, 2026",
    aspect: "vertical",
    project: {
      description:
        "a soft, dreamlike nursery wall: three bunnies drifting between clouds, painted by hand in warm creams and dusky pinks to keep the room calm and light.",
      gallery: [
        { src: "/portraits/nursery-bunnies.jpg", caption: "the finished wall" },
      ],
    },
  },
  {
    id: "portrait-02",
    src: "/portraits/joshua-1.jpg",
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
    src: "/portraits/joshua-3.jpg",
    title: "joshua 3",
    caption: "acrylic on wood, 2026",
    aspect: "vertical",
    project: {
      description: "",
      slideshow: true,
      gallery: [
        { src: "/portraits/joshua-3/blueboy-01.jpg", caption: "work in progress 1" },
        { src: "/portraits/joshua-3/blueboy-02.jpg", caption: "work in progress 2" },
        { src: "/portraits/joshua-3/blueboy-03.jpg", caption: "work in progress 3" },
        { src: "/portraits/joshua-3/blueboy-04.jpg", caption: "work in progress 4" },
        { src: "/portraits/joshua-3/blueboy-05.jpg", caption: "work in progress 5" },
        { src: "/portraits/joshua-3/blueboy-06.jpg", caption: "work in progress 6" },
        { src: "/portraits/joshua-3/blueboy-07.jpg", caption: "work in progress 7" },
      ],
    },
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
