import { galleryItems } from "./gallery";

export type MuralItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: "tall" | "wide";
};

export const muralIntro = {
  heading: "on the wall",
  lead: "large-scale murals and wall paintings, made for the architecture they inhabit.",
};

export const muralItems: MuralItem[] = galleryItems.map((item) => ({
  id: item.slug,
  src: item.src,
  title: item.title,
  caption: item.location,
  aspect: item.aspect,
}));
