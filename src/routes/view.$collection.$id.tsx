import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { portraitItems, type PortraitItem } from "@/lib/portraits";

type ViewItem = PortraitItem & { images?: string[] };

function getItems(collection: string): ViewItem[] | null {
  if (collection === "on-canvas") return portraitItems;
  return null;
}

export const Route = createFileRoute("/view/$collection/$id")({
  loader: ({ params }) => {
    const items = getItems(params.collection);
    const index = items?.findIndex((i) => i.slug === params.id || i.id === params.id) ?? -1;
    if (!items || index < 0) throw notFound();
    const item = items[index];
    if (!item) throw notFound();
    if (params.id !== item.slug) {
      throw redirect({ to: "/view/$collection/$id", params: { collection: params.collection, id: item.slug }, statusCode: 301 });
    }
    return {
      collection: params.collection,
      items,
      index,
      item,
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.item.title ?? "view"} — jarvisgötz.co` },
      { name: "description", content: loaderData?.item.caption ?? "" },
      { property: "og:title", content: `${loaderData?.item.title ?? "view"} — jarvisgötz.co` },
      { property: "og:description", content: loaderData?.item.caption ?? "" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ViewPage,
  notFoundComponent: ViewNotFound,
});

function ViewPage() {
  const { collection, items, index, item } = Route.useLoaderData();
  const prev = items[(index - 1 + items.length) % items.length];
  const next = items[(index + 1) % items.length];
  if (!prev || !next) throw notFound();
  const slides = item.images?.length ? item.images : [item.src];
  const [slide, setSlide] = useState(0);
  useEffect(() => setSlide(0), [item.id]);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length, item.id]);

  return (
    <div className="fixed inset-0 z-[90] bg-background">
      {slides.map((src, i) => (
        <img
          key={src + i}
          src={src}
          alt={item.title}
          onClick={() => slides.length > 1 && setSlide((s) => (s + 1) % slides.length)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* subtle legibility gradient */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      <Link
        to="/"
        className="absolute top-5 left-5 md:top-8 md:left-8 label-uppercase text-white/70 hover:text-white transition-colors"
        aria-label="back to gallery"
      >
        &larr; back
      </Link>

      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-6">
        <Link
          to="/view/$collection/$id"
          params={{ collection, id: prev.slug }}
          className="h-10 w-10 flex items-center justify-center rounded-full text-white/50 hover:text-white transition-colors"
          aria-label="previous"
        >
          <span className="text-2xl leading-none">&#8249;</span>
        </Link>
      </div>
      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 right-6">
        <Link
          to="/view/$collection/$id"
          params={{ collection, id: next.slug }}
          className="h-10 w-10 flex items-center justify-center rounded-full text-white/50 hover:text-white transition-colors"
          aria-label="next"
        >
          <span className="text-2xl leading-none">&#8250;</span>
        </Link>
      </div>

      <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
        <p className="heading-section text-white">{item.title}</p>
        <p className="label-uppercase mt-2 text-white/70">{item.caption}</p>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-8 right-6 md:bottom-12 md:right-10 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`image ${i + 1}`}
              className={`h-1.5 w-1.5 rounded-full transition-colors ${i === slide ? "bg-white" : "bg-white/40"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ViewNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="heading-display text-foreground">not found</h1>
      <Link to="/" className="label-uppercase text-muted-foreground hover:text-foreground transition-colors">
        &larr; back home
      </Link>
    </div>
  );
}
