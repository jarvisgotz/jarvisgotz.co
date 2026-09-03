import dummy01 from "../../public/portraits/dummy-01.jpg";
import dummy02 from "../../public/portraits/dummy-02.jpg";
import dummy03 from "../../public/portraits/dummy-03.jpg";
import dummy04 from "../../public/portraits/dummy-04.jpg";
import dummy05 from "../../public/portraits/dummy-05.jpg";
import dummy06 from "../../public/portraits/dummy-06.jpg";
import dummy07 from "../../public/portraits/dummy-07.jpg";
import dummy08 from "../../public/portraits/dummy-08.jpg";
import dummy09 from "../../public/portraits/dummy-09.jpg";
import dummy10 from "../../public/portraits/dummy-10.jpg";
import dummy11 from "../../public/portraits/dummy-11.jpg";
import dummy12 from "../../public/portraits/dummy-12.jpg";
import dummy13 from "../../public/portraits/dummy-13.jpg";
import dummy14 from "../../public/portraits/dummy-14.jpg";
import dummy15 from "../../public/portraits/dummy-15.jpg";

export type PortraitItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: "vertical" | "square";
};

export const portraitIntro = {
  heading: "portraits",
  lead: "commissioned portraits, painted from life and memory. each piece is built to hold the sitter — their posture, light, and quietest expression.",
};

export const portraitItems: PortraitItem[] = [
  {
    id: "portrait-01",
    src: dummy01,
    title: "study in ochre",
    caption: "oil on linen, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-02",
    src: dummy02,
    title: "the architect",
    caption: "oil on panel, 2024",
    aspect: "square",
  },
  {
    id: "portrait-03",
    src: dummy03,
    title: "terracotta self",
    caption: "oil on canvas, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-04",
    src: dummy04,
    title: "blue hour",
    caption: "oil on linen, 2024",
    aspect: "square",
  },
  {
    id: "portrait-05",
    src: dummy05,
    title: "sage profile",
    caption: "charcoal and oil, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-06",
    src: dummy06,
    title: "dusty rose",
    caption: "oil on panel, 2024",
    aspect: "square",
  },
  {
    id: "portrait-07",
    src: dummy07,
    title: "olive garden",
    caption: "oil on canvas, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-08",
    src: dummy08,
    title: "greige interior",
    caption: "oil on linen, 2024",
    aspect: "square",
  },
  {
    id: "portrait-09",
    src: dummy09,
    title: "mocha light",
    caption: "oil on canvas, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-10",
    src: dummy10,
    title: "stone figure",
    caption: "oil on panel, 2024",
    aspect: "square",
  },
  {
    id: "portrait-11",
    src: dummy11,
    title: "umber shadow",
    caption: "oil on linen, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-12",
    src: dummy12,
    title: "sand portrait",
    caption: "oil on canvas, 2024",
    aspect: "square",
  },
  {
    id: "portrait-13",
    src: dummy13,
    title: "dusty teal",
    caption: "oil on panel, 2025",
    aspect: "vertical",
  },
  {
    id: "portrait-14",
    src: dummy14,
    title: "cool grey",
    caption: "oil on linen, 2024",
    aspect: "square",
  },
  {
    id: "portrait-15",
    src: dummy15,
    title: "taupe study",
    caption: "oil on canvas, 2025",
    aspect: "vertical",
  },
];
