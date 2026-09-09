export type MuralItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: "vertical" | "square";
};

export const muralIntro = {
  heading: "on the wall",
  lead: "large-scale murals and wall paintings, made for the architecture they inhabit.",
};

export const muralItems: MuralItem[] = [
  {
    id: "mural-01",
    src: "/murals/dummy-01.jpg",
    title: "slate court",
    caption: "private residence, 2025",
    aspect: "vertical",
  },
  {
    id: "mural-02",
    src: "/murals/dummy-02.jpg",
    title: "umber hall",
    caption: "hotel lobby, 2024",
    aspect: "square",
  },
  {
    id: "mural-03",
    src: "/murals/dummy-03.jpg",
    title: "stone study",
    caption: "gallery installation, 2025",
    aspect: "vertical",
  },
  {
    id: "mural-04",
    src: "/murals/dummy-04.jpg",
    title: "moss room",
    caption: "restaurant, 2024",
    aspect: "square",
  },
  {
    id: "mural-05",
    src: "/murals/dummy-05.jpg",
    title: "clay facade",
    caption: "estate exterior, 2025",
    aspect: "vertical",
  },
  {
    id: "mural-06",
    src: "/murals/dummy-06.jpg",
    title: "grey hour",
    caption: "penthouse loft, 2024",
    aspect: "square",
  },
];
