import { describe, expect, test } from "bun:test";
import { findPortrait, portraitItems } from "../src/lib/portraits";

describe("named painting addresses", () => {
  test.each([
    ["portrait-01", "nursery-bunnies"],
    ["portrait-02", "joshua-1"],
    ["portrait-04", "joshua-3"],
    ["portrait-05", "doorway-robin"],
    ["portrait-07", "marlise"],
    ["portrait-08", "chase"],
    ["portrait-09", "clandestino-bali"],
    ["portrait-10", "chapter-one"],
  ])("%s resolves to %s and keeps its old address working", (id, slug) => {
    expect(findPortrait(id)?.slug).toBe(slug);
    expect(findPortrait(slug)?.id).toBe(id);
  });

  test("addresses are unique", () => {
    expect(new Set(portraitItems.map((item) => item.slug)).size).toBe(portraitItems.length);
  });

  test("unknown addresses do not match", () => {
    expect(findPortrait("missing-painting")).toBeUndefined();
  });

  test("remaining placeholder paintings are removed", () => {
    expect(findPortrait("terracotta-self")).toBeUndefined();
    expect(findPortrait("dusty-rose")).toBeUndefined();
    expect(portraitItems.filter((item) => item.src.includes("dummy-"))).toHaveLength(0);
  });

  test("chase opens the basic fullscreen view, not a project page", () => {
    const chase = findPortrait("chase");
    expect(chase).toBeDefined();
    expect(chase?.project).toBeUndefined();
  });

  test("clandestino bali has its own project page", () => {
    expect(findPortrait("clandestino-bali")?.project?.gallery).toHaveLength(1);
  });

  test("doorway robin opens a project page using its existing photo", () => {
    expect(findPortrait("doorway-robin")?.project?.gallery).toEqual([
      { src: "/portraits/doorway-robin.jpg", caption: "" },
    ]);
    expect(findPortrait("portrait-05")?.project).toBeDefined();
  });

  test("chapter one is labelled and opens the basic fullscreen view", () => {
    const chapterOne = findPortrait("chapter-one");
    expect(chapterOne?.title).toBe("chapter one");
    expect(chapterOne?.caption).toBe("acrylic on canvas, 2024");
    expect(chapterOne?.project).toBeUndefined();
  });

  test("the gallery runs in the agreed order", () => {
    expect(portraitItems.map((item) => item.slug)).toEqual([
      "joshua-3",
      "nursery-bunnies",
      "joshua-1",
      "doorway-robin",
      "chapter-one",
      "chase",
      "clandestino-bali",
      "marlise",
    ]);
  });

  test("both joshua 1 pictures use the round cutout", () => {
    const joshua1 = findPortrait("joshua-1");
    expect(joshua1?.src).toBe("/portraits/joshua-1/round.webp");
    expect(joshua1?.project?.gallery.map((entry) => entry.src)).toEqual([
      "/portraits/joshua-1/round.webp",
    ]);
    expect(joshua1?.transparent).toBe(true);
  });

  test("the joshua 3 tile rotates between the finished painting and the first session", () => {
    const joshua3 = findPortrait("joshua-3");
    expect(joshua3?.tileImages).toEqual([
      "/portraits/joshua-3/aligned/blueboy-final.jpg",
      "/portraits/joshua-3/aligned/blueboy-01.jpg",
    ]);
    // the cover stays the finished painting, so the tile opens on it
    expect(joshua3?.tileImages?.[0]).toBe(joshua3?.src);
  });

  test("no other tile rotates", () => {
    expect(
      portraitItems
        .filter((item) => item.slug !== "joshua-3")
        .every((item) => item.tileImages === undefined),
    ).toBe(true);
  });

  test("only the four breakdown pieces carry the project marker", () => {
    expect(
      portraitItems.filter((item) => item.breakdown).map((item) => item.slug),
    ).toEqual(["nursery-bunnies", "doorway-robin", "clandestino-bali", "marlise"]);
  });
});