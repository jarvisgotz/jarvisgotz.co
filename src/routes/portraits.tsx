import { useState, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { portraitIntro, portraitItems, type PortraitItem } from "@/lib/portraits";
import { Lightbox } from "@/components/Lightbox";

export const Route = createFileRoute("/portraits")({
  head: () => ({
    meta: [
      { title: "Portraits — jarvisgötz.co" },
      { name: "description", content: "Commissioned portrait paintings — people, pets, and places, painted to order." },
      { property: "og:title", content: "Portraits — jarvisgötz.co" },
      { property: "og:description", content: "Commissioned portrait paintings — people, pets, and places, painted to order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortraitsPage,
});

const textBreaks = [
  {
    heading: "from sittings to finished work",
    body: "most portraits begin with a few hours in the studio or a quiet room. i work quickly in charcoal and thin oil to find the posture, then build the surface over several weeks. the finished painting is always somewhere between the person and the light they were sitting in.",
  },
  {
    heading: "pets, places, and people",
    body: "portraits are not only faces. a favourite room, a dog in a window, a pair of hands — these hold as much presence as a formal likeness. i take the same care with each, whether the commission is a small panel or a large canvas.",
  },
];

function PortraitsPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % portraitItems.length));
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + portraitItems.length) % portraitItems.length,
    );
  }, []);

  const activeItem: PortraitItem | null =
    activeIndex !== null ? portraitItems[activeIndex] : null;

  return (
    <>
      <section className="pt-40 md:pt-56 pb-16 md:pb-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="heading-display text-foreground">{portraitIntro.heading}</h1>
          <div className="divider-gold mx-auto mt-8" />
          <p className="mt-10 text-muted-foreground text-lg md:text-xl leading-relaxed">
            {portraitIntro.lead}
          </p>
        </div>
      </section>

      <section className="pb-24 md:pb-32 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <MasonryGroup
            items={portraitItems.slice(0, 5)}
            startIndex={0}
            onOpen={openLightbox}
          />

          <TextBreak {...textBreaks[0]} />

          <MasonryGroup
            items={portraitItems.slice(5, 10)}
            startIndex={5}
            onOpen={openLightbox}
          />

          <TextBreak {...textBreaks[1]} />

          <MasonryGroup
            items={portraitItems.slice(10, 15)}
            startIndex={10}
            onOpen={openLightbox}
          />
        </div>
      </section>

      <Lightbox
        item={activeItem}
        isOpen={activeIndex !== null}
        onClose={closeLightbox}
        onNext={goNext}
        onPrev={goPrev}
      />
    </>
  );
}

function MasonryGroup({
  items,
  startIndex,
  onOpen,
}: {
  items: PortraitItem[];
  startIndex: number;
  onOpen: (index: number) => void;
}) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8">
      {items.map((item, i) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpen(startIndex + i)}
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
        </button>
      ))}
    </div>
  );
}

function TextBreak({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center py-20 md:py-28 px-6">
      <h2 className="heading-section text-foreground text-2xl md:text-3xl">
        {heading}
      </h2>
      <div className="divider-gold mx-auto mt-6" />
      <p className="mt-8 text-muted-foreground text-base md:text-lg leading-relaxed">
        {body}
      </p>
    </div>
  );
}
