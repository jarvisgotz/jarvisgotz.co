import { createFileRoute, Link } from "@tanstack/react-router";
import { heroImages } from "@/lib/gallery";
import { portraitItems, type PortraitItem } from "@/lib/portraits";
import { Slideshow } from "@/components/Slideshow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "jarvisgötz.co — bespoke murals and paintings" },
      { name: "description", content: "Bespoke murals and commissioned paintings on canvas, tailored to your space." },
      { property: "og:title", content: "jarvisgötz.co — bespoke murals and paintings" },
      { property: "og:description", content: "Bespoke murals and commissioned paintings on canvas, tailored to your space." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      <section className="relative h-[70vh] md:h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Slideshow
            images={heroImages}
            alt="Artist painting a large-scale mural in a dramatic studio"
            className="w-full h-full"
            imageClassName="object-contain object-[50%_60%] md:object-cover md:object-center"
            interval={7000}
            loading="eager"
            width={1920}
            height={1080}
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <h1 className="hero-name relative px-6 text-center">ollie jarvis</h1>
      </section>

      <section className="py-12 md:py-16 px-6 flex justify-center">
        <Link to="/contact" className="btn-contact">
          contact
        </Link>
      </section>

      <section className="pb-24 md:pb-32 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <MasonryGroup items={portraitItems} />
        </div>
      </section>
    </div>
  );
}

function MasonryGroup({ items }: { items: PortraitItem[] }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8">
      {items.map((item) => (
        <Link
          key={item.id}
          {...(item.project
            ? { to: "/project/$id" as const, params: { id: item.id } }
            : { to: "/view/$collection/$id" as const, params: { collection: "on-canvas", id: item.id } })}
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
