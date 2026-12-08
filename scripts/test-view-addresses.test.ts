import { describe, expect, test } from "bun:test";
import { Route as ViewRoute } from "../src/routes/view.$id";
import { Route as LegacyViewRoute } from "../src/routes/view.$collection.$id";

type Redirect = {
  status?: number;
  options?: { to?: string; params?: unknown; statusCode?: number };
};

/** The fullscreen route's own address shape, read from the route modules. */
function viewLoader(params: { id: string }) {
  const loader = ViewRoute.options.loader;
  if (!loader) throw new Error("the fullscreen route has no loader");
  return loader({ params, location: { pathname: `/view/${params.id}` } } as never) as {
    item?: { slug: string };
  };
}

function legacyLoader(params: { collection: string; id: string }) {
  const loader = LegacyViewRoute.options.loader;
  if (!loader) throw new Error("the legacy fullscreen route has no loader");
  return loader({ params, location: { pathname: `/view/${params.collection}/${params.id}` } } as never);
}

function thrownRedirect(run: () => unknown): Redirect {
  try {
    run();
  } catch (thrown) {
    return thrown as Redirect;
  }
  throw new Error("expected the address to redirect");
}

describe("fullscreen addresses", () => {
  test("every fullscreen address now opens the painting's own page", () => {
    for (const address of ["doorway-robin", "chapter-one", "chase", "portrait-05"]) {
      const redirect = thrownRedirect(() => viewLoader({ id: address }));
      expect(redirect.options?.to).toBe("/project/$id");
      expect(redirect.options?.statusCode).toBe(301);
    }
    expect(thrownRedirect(() => viewLoader({ id: "chase" })).options?.params).toEqual({ id: "chase" });
  });

  test("an unknown painting is not found", () => {
    expect(() => viewLoader({ id: "missing-painting" })).toThrow();
  });

  test("the old /view/on-canvas/<painting> address moves permanently", () => {
    const redirect = thrownRedirect(() => legacyLoader({ collection: "on-canvas", id: "marlise" }));
    expect(redirect.options?.to).toBe("/view/$id");
    expect(redirect.options?.params).toEqual({ id: "marlise" });
    expect(redirect.options?.statusCode).toBe(301);
    expect(redirect.status).toBe(301);
  });

  test("the old address with a numeric id moves too", () => {
    const redirect = thrownRedirect(() => legacyLoader({ collection: "on-canvas", id: "portrait-01" }));
    expect(redirect.options?.to).toBe("/view/$id");
    expect(redirect.options?.params).toEqual({ id: "nursery-bunnies" });
  });

  test("the old address with an unknown painting is not found", () => {
    expect(() => legacyLoader({ collection: "on-canvas", id: "missing-painting" })).toThrow();
  });
});
