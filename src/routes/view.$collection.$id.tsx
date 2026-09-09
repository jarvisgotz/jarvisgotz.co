import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { portraitItems } from "@/lib/portraits";
import { muralItems } from "@/lib/murals";

type ViewItem = { id: string; src: string; title: string; caption: string };

function getItems(collection: string): ViewItem[] | null {
  if (collection === "on-canvas") return portraitItems;
  if (collection === "on-the-wall") return muralItems;
  return null;
}

export const Route = createFileRoute("/view/$collection/$id")({
  loader: ({ params }) => {
    const items = getItems(params.collection);
    const index = items?.findIndex((i) => i.id === params.id) ?? -1;
    if (!items || index < 0) throw notFound();
    return {
      collection: params.collection,
      items,
      index,
      item: items[index],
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

  return (
    <div className="fixed inset-0 z-[90] bg-background">
      <img
        src={item.src}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* subtle legibility gradient */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      <Link
        to={collection === "on-canvas" ? "/on-canvas" : "/on-the-wall"}
        className="absolute top-5 left-5 md:top-8 md:left-8 label-uppercase text-white/70 hover:text-white transition-colors"
        aria-label="back to gallery"
      >
        &larr; back
      </Link>

      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-6">
        <Link
          to="/view/$collection/$id"
          params={{ collection, id: prev.id }}
          className="h-10 w-10 flex items-center justify-center rounded-full text-white/50 hover:text-white transition-colors"
          aria-label="previous"
        >
          <span className="text-2xl leading-none">&#8249;</span>
        </Link>
      </div>
      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 right-6">
        <Link
          to="/view/$collection/$id"
          params={{ collection, id: next.id }}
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
