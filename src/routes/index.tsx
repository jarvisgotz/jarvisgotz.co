import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { heroImages } from "@/lib/gallery";
import { portraitItems, type PortraitItem } from "@/lib/portraits";
import { Slideshow } from "@/components/Slideshow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ollie jarvis" },
      { name: "description", content: "paintings by ollie jarvis." },
      { property: "og:title", content: "ollie jarvis" },
      { property: "og:description", content: "paintings by ollie jarvis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      <section className="relative h-[100svh] md:h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Slideshow
            images={heroImages}
            alt="Artist painting a large-scale mural in a dramatic studio"
            className="w-full h-full"
            imageClassName="object-cover object-center"
            interval={7000}
            loading="eager"
            width={1920}
            height={1080}
          />
        </div>
        <h1 className="hero-name relative px-6 text-center">ollie jarvis</h1>
      </section>

      <section className="py-12 md:py-16 px-6 flex justify-center">
        <Link to="/contact" className="btn-contact">
          contact me !
        </Link>
      </section>

      <section className="pb-24 md:pb-32 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <GalleryGroup items={portraitItems} />
        </div>
      </section>
    </div>
  );
}

/** Two columns on phones and tablets, three from the desktop breakpoint up. */
function useGalleryColumns() {
  const hydrated = useHydrated();
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setColumns(width >= 1024 ? 3 : 2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return hydrated ? columns : 1;
}

/**
 * Columns are filled one item at a time, so the first tile of every column is a
 * known neighbour: the second item always sits to the right of the first.
 * A `wide` tile stretches across every column but the first, so the lead tile
 * keeps its own column while the wide one fills the centre and right.
 * On phones and tablets the wide tile instead spans both columns and leads,
 * with the rest of the gallery flowing in a two-column masonry beneath it.
 */
function GalleryGroup({ items }: { items: PortraitItem[] }) {
  const columns = useGalleryColumns();
  const wideIndex = items.findIndex((item) => item.wide);
  const wide = wideIndex >= 0 ? items[wideIndex] : undefined;
  const rest = wide ? items.filter((_, index) => index !== wideIndex) : items;
  const groups = Array.from({ length: columns }, (_, column) =>
    rest.filter((_, index) => index % columns === column),
  );

  // Phones and tablets: the wide tile spans both columns and comes first.
  if (columns === 2 && wide) {
    return (
      <div className="space-y-6 md:space-y-8">
        <GalleryCard item={wide} />
        <div className="flex gap-6 md:gap-8">
          {groups.map((group, column) => (
            <div key={column} className="min-w-0 flex-1 space-y-6 md:space-y-8">
              {group.map((item) => (
                <GalleryCard key={item.id} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const first = groups[0];

  if (!wide || !first) {
    return (
      <div className="flex gap-6 md:gap-8">
        {groups.map((group, column) => (
          <div key={column} className="min-w-0 flex-1 space-y-6 md:space-y-8">
            {group.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-6 md:gap-8">
      <div className="min-w-0 flex-1 space-y-6 md:space-y-8">
        {first.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>
      <div className="min-w-0 flex-[2] space-y-6 md:space-y-8">
        <GalleryCard item={wide} />
        <div className="flex gap-6 md:gap-8">
          {groups.slice(1).map((group, column) => (
            <div key={column} className="min-w-0 flex-1 space-y-6 md:space-y-8">
              {group.map((item) => (
                <GalleryCard key={item.id} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GalleryCard({ item }: { item: PortraitItem }) {
  return (
    <Link
      {...(item.project
        ? { to: "/project/$id" as const, params: { id: item.slug } }
        : { to: "/view/$collection/$id" as const, params: { collection: "on-canvas", id: item.slug } })}
      className={`group block w-full text-left gallery-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        item.transparent ? "gallery-item--round" : ""
      }`}
    >
      {/* Transparent cutouts are painted right up to the edge of their canvas,
          so the picture itself never grows inside its frame: instead the frame
          grows out of the tile, which zooms without slicing the outline off. */}
      <div className="relative">
      <div
        className={`overflow-hidden ${
          item.transparent ? "bg-background gallery-frame--round" : "bg-muted"
        }`}
      >
        {item.tileImages ? (
          /* A tile that shows the painting at more than one stage: the same
             soft crossfade as the project pages, but with no arrows and no
             swipe, so the tile stays a single link. */
          <Slideshow
            images={item.tileImages}
            alt={item.title}
            className="w-full"
            imageClassName={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]${
              item.transparent ? "" : " group-hover:scale-[1.03]"
            }`}
            interval={4500}
            fadeDuration={1200}
            loading="lazy"
            controls={false}
          />
        ) : (
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            className={`w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]${
              item.transparent ? "" : " group-hover:scale-[1.03]"
            }`}
          />
        )}
      </div>
      {item.breakdown && (
        <span
          aria-label="full project breakdown"
          className="pointer-events-none absolute bottom-3 right-3 md:bottom-4 md:right-4 flex h-16 w-16 md:h-20 md:w-20 -rotate-12 items-center justify-center rounded-full bg-foreground text-background text-center text-[10px] md:text-xs leading-tight tracking-wide"
        >
          the
          <br />
          process
        </span>
      )}
      </div>
      <div className="mt-4 px-1">
        <p className="heading-section text-foreground text-base md:text-lg">
          {item.title}
        </p>
        <p className="label-uppercase mt-1">{item.caption}</p>
      </div>
    </Link>
  );
}
