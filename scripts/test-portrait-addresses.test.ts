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
    ["portrait-11", "thirsty"],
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

  test("chase opens its own page", () => {
    const chase = findPortrait("chase");
    expect(chase).toBeDefined();
    expect(chase?.project?.gallery).toHaveLength(3);
  });

  test("bunnies keeps setup and design before the greyscale stages and ends with the finished room", () => {
    const bunnies = findPortrait("nursery-bunnies");
    expect(bunnies?.project?.miniGallery?.map((photo) => photo.src)).toEqual([
      "/portraits/bunnies-prep/prep-wall-full.webp",
      "/portraits/bunnies-prep/prep-design-full.webp",
      "/portraits/bunnies-prep/prep-greyscale-01.webp",
      "/portraits/bunnies-prep/prep-greyscale-02.webp",
    ]);
    expect(bunnies?.project?.miniGalleryColumns).toBe(2);
    expect(bunnies?.src).toBe("/portraits/bunnies-finished.webp");
    expect(bunnies?.project?.gallery).toEqual([
      { src: "/portraits/bunnies-finished.webp", caption: "" },
    ]);
  });

  test("clandestino bali rotates all four photos from the third and has its own mosaic", () => {
    const clandestino = findPortrait("clandestino-bali");
    expect(clandestino?.tileImages?.map((src) => src.split("/").at(-1))).toEqual([
      "clandestino-03.webp",
      "clandestino-04.webp",
      "clandestino-01.webp",
      "clandestino-02.webp",
    ]);
    expect(clandestino?.src).toBe(clandestino?.tileImages?.[0]);
    expect(clandestino?.project?.gallery.map((entry) => entry.src.split("/").at(-1))).toEqual([
      "clandestino-01.webp",
      "clandestino-02.webp",
      "clandestino-03.webp",
      "clandestino-04.webp",
    ]);
    expect(clandestino?.project?.layout).toBe("mosaic");
    expect(clandestino?.project?.slideshow).toBeUndefined();
  });

  test("doorway robin opens a project page using its existing photo", () => {
    expect(findPortrait("doorway-robin")?.project?.gallery).toEqual([
      { src: "/portraits/doorway-robin.jpg", caption: "" },
    ]);
    expect(findPortrait("portrait-05")?.project).toBeDefined();
  });

  test("the three new clandestino photos belong only to the mini gallery", () => {
    const item = findPortrait("clandestino-bali");
    const mini = item?.project?.miniGallery;
    expect(mini?.map((photo) => photo.src)).toEqual([
      "/portraits/clandestino-bali/clandestino-evening.webp",
      "/portraits/clandestino-bali/clandestino-dog.webp",
      "/portraits/clandestino-bali/clandestino-terrace.webp",
    ]);
    for (const photo of mini ?? []) {
      expect(item?.tileImages).not.toContain(photo.src);
      expect(item?.project?.gallery.map((entry) => entry.src)).not.toContain(photo.src);
    }
  });

  test("the marlise preparation row is six items with the painting clip playing in place of a still", () => {
    const item = findPortrait("marlise");
    const mini = item?.project?.miniGallery;
    expect(mini?.map((photo) => photo.src)).toEqual([
      "/portraits/marlise-prep/prep-tools.webp",
      "/portraits/marlise-prep/prep-canvas.webp",
      "/portraits/marlise-prep/prep-underdrawing.webp",
      "/portraits/marlise-prep/prep-easel.webp",
      "/portraits/marlise-prep/prep-brushwork.webp",
      "/portraits/marlise-prep/prep-hand.webp",
    ]);
    // three across, so the strip runs tools/canvas/underdrawing, easel/clip/hand
    expect(item?.project?.miniGalleryColumns).toBe(3);
    // the painting session loops in place of its still; every other item is a still
    const clip = mini?.find((photo) => photo.video);
    expect(clip?.video).toBe("/portraits/marlise-prep/prep-brushwork.mp4");
    expect(mini?.filter((photo) => photo.video)).toHaveLength(1);
    expect(item?.project?.miniGalleryNote).toBe(
      "this commission called for a custom canvas size of 35x35 inches. after cutting the wood, assembling the frame, stretching, priming, and sanding the canvas, i was ready to get started.",
    );
    for (const photo of mini ?? []) {
      expect(item?.tileImages ?? []).not.toContain(photo.src);
      expect(item?.tileImages ?? []).not.toContain(photo.video);
      expect(item?.project?.gallery.map((entry) => entry.src)).not.toContain(photo.src);
    }
  });

  test("chapter one is labelled and opens its own page", () => {
    const chapterOne = findPortrait("chapter-one");
    expect(chapterOne?.title).toBe("chapter one");
    expect(chapterOne?.caption).toBe("acrylic on canvas, 2024");
    expect(chapterOne?.project?.gallery).toHaveLength(1);
    expect(chapterOne?.src).toBe("/portraits/chapter-one.webp");
    expect(chapterOne?.project?.gallery?.[0]?.src).toBe("/portraits/chapter-one.webp");
  });

  test("the gallery runs in the agreed order", () => {
    expect(portraitItems.map((item) => item.slug)).toEqual([
      "joshua-3",
      "nursery-bunnies",
      "joshua-1",
      "doorway-robin",
      "chapter-one",
      "marlise",
      "clandestino-bali",
      "chase",
      "thirsty",
    ]);
  });

  test("joshua 1 rotates the finished cutout and the completed progress cutout on both views", () => {
    const joshua1 = findPortrait("joshua-1");
    expect(joshua1?.src).toBe("/portraits/joshua-1/round.webp");
    expect(joshua1?.tileImages).toEqual([
      "/portraits/joshua-1/round.webp",
      "/portraits/joshua-1/round-progress.webp",
    ]);
    expect(joshua1?.project?.gallery.map((entry) => entry.src)).toEqual(joshua1?.tileImages);
    expect(joshua1?.project?.slideshow).toBe(true);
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

  test("chase uses chase3, chase1, chase2 on both the tile and page, replacing the original", () => {
    const chase = findPortrait("chase");
    const images = chase?.tileImages;
    expect(images?.map((src) => src.split("/").at(-1))).toEqual([
      "chase3.webp", "chase1.webp", "chase2.webp",
    ]);
    expect(chase?.src).toBe(images?.[0]);
    expect(chase?.project?.gallery.map((entry) => entry.src)).toEqual(images);
    expect(chase?.project?.slideshow).toBe(true);
    expect(chase?.project?.maxWidth).toBe(76);
    expect(chase?.project?.gallery.some((entry) => entry.src.endsWith("/chase.webp"))).toBe(false);
  });

  test("no other tile rotates", () => {
    expect(
      portraitItems
        .filter((item) => !["joshua-3", "chase", "joshua-1", "clandestino-bali"].includes(item.slug))
        .every((item) => item.tileImages === undefined),
    ).toBe(true);
  });

  test("rotating tiles change at different beats", () => {
    const rotating = portraitItems.filter((item) => item.tileImages);
    expect(rotating.length).toBeGreaterThan(1);
    expect(rotating.every((item) => item.tileDelay && item.tileInterval)).toBe(true);
    expect(new Set(rotating.map((item) => item.tileDelay)).size).toBe(rotating.length);
    const faster = rotating.filter((item) => item.slug !== "joshua-3");
    // beats must differ from each other; the gallery order they appear in is irrelevant
    expect(faster.map((item) => (item.tileDelay ?? 0) % 3000).sort((a, b) => a - b)).toEqual([400, 1000, 2200]);
    expect(new Set(faster.map((item) => (item.tileDelay ?? 0) % 3000)).size).toBe(faster.length);
  });

  test("the other homepage slideshows share a three-second rotation", () => {
    for (const slug of ["joshua-1", "chase", "clandestino-bali"]) {
      expect(findPortrait(slug)?.tileInterval).toBe(3000);
    }
  });

  test("joshua 3 keeps its existing timing", () => {
    expect(findPortrait("joshua-3")?.tileInterval).toBe(4800);
    expect(findPortrait("joshua-3")?.tileDelay).toBe(2400);
  });

  test("only the three breakdown pieces carry the project marker", () => {
    expect(
      portraitItems
        .filter((item) => item.breakdown)
        .map((item) => item.slug)
        .sort(),
    ).toEqual(["clandestino-bali", "marlise", "nursery-bunnies"]);
  });
});