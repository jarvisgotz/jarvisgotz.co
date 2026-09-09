import { createFileRoute, Link } from "@tanstack/react-router";
import { portraitIntro, portraitItems, type PortraitItem } from "@/lib/portraits";

export const Route = createFileRoute("/on-canvas")({
  head: () => ({
    meta: [
      { title: "On Canvas — jarvisgötz.co" },
      { name: "description", content: "Commissioned paintings on canvas — people, pets, and places, painted to order." },
      { property: "og:title", content: "On Canvas — jarvisgötz.co" },
      { property: "og:description", content: "Commissioned paintings on canvas — people, pets, and places, painted to order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortraitsPage,
});


function PortraitsPage() {
  return (
    <>
      <section className="pt-40 md:pt-56 pb-16 md:pb-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="heading-display text-foreground">{portraitIntro.heading}</h1>
          <div className="divider-gold mx-auto mt-8" />
        </div>
      </section>

      <section className="pb-24 md:pb-32 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <MasonryGroup items={portraitItems} />
        </div>
      </section>
    </>
  );
}

function MasonryGroup({ items }: { items: PortraitItem[] }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8">
      {items.map((item) => (
        <Link
          key={item.id}
          to="/view/$collection/$id"
          params={{ collection: "on-canvas", id: item.id }}
          className="group block w-full text-left break-inside-avoid gallery-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <div className="overflow-hidden bg-muted">
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="mt-4 px-1">
            <p className="heading-section text-foreground text-base md:text-lg">
              {item.title}
            </p>
            <p className="label-uppercase mt-1">{item.caption}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
