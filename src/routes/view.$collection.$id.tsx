import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { findPortrait } from "@/lib/portraits";

/**
 * Fullscreen addresses used to carry a collection segment (/view/on-canvas/...).
 * Those addresses are kept alive for bookmarks and shared links: they move
 * permanently to the current /view/<painting> address.
 */
export const Route = createFileRoute("/view/$collection/$id")({
  loader: ({ params }) => {
    const item = findPortrait(params.id);
    if (!item) throw notFound();
    throw redirect({ to: "/view/$id", params: { id: item.slug }, statusCode: 301 });
  },
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: LegacyView,
  notFoundComponent: LegacyViewNotFound,
});

function LegacyView() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <Link to="/" className="label-uppercase text-muted-foreground hover:text-foreground transition-colors">
        &larr; back home
      </Link>
    </div>
  );
}

function LegacyViewNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="heading-display text-foreground">not found</h1>
      <Link to="/" className="label-uppercase text-muted-foreground hover:text-foreground transition-colors">
        &larr; back home
      </Link>
    </div>
  );
}
