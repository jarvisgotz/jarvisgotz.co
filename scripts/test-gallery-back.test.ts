import { describe, expect, test } from "bun:test";
import { openedFromGallery } from "@/components/GalleryBackLink";

describe("gallery back links", () => {
  test("a painting opened from a gallery tile returns through browser history", () => {
    expect(openedFromGallery({ fromGallery: true })).toBe(true);
  });

  test("a directly opened painting falls back to the home page", () => {
    expect(openedFromGallery({})).toBe(false);
    expect(openedFromGallery(undefined)).toBe(false);
  });

  test("an unrelated history state is not treated as a gallery visit", () => {
    expect(openedFromGallery({ fromGallery: false })).toBe(false);
    expect(openedFromGallery("fromGallery")).toBe(false);
  });
});
