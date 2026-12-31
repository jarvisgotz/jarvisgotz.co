import { useEffect, useRef, useState } from "react";

/** A slide, optionally with the part of the picture the frame should favour. */
export type SlideshowImage = string | { src: string; position?: string };

type SlideshowProps = {
  images: SlideshowImage[];
  alt: string;
  className?: string;
  imageClassName?: string;
  interval?: number;
  /** How long the first picture holds before the first change, for tiles that should not blink in step. */
  startDelay?: number;
  fadeDuration?: number;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  /** Set to false for a decorative strip: no arrows, no swipe. */
  controls?: boolean;
  /** Expose a pause control and start still when reduced motion is preferred. */
  pausable?: boolean;
};

export function Slideshow({
  images,
  alt,
  className = "",
  imageClassName = "object-cover",
  interval = 4000,
  startDelay,
  fadeDuration = 1000,
  width,
  height,
  loading = "lazy",
  controls = true,
  pausable = false,
}: SlideshowProps) {
  const [{ index, previousIndex }, setSlide] = useState({ index: 0, previousIndex: -1 });
  const [playing, setPlaying] = useState(!pausable);
  const touchStartX = useRef<number | null>(null);
  const firstChange = useRef(true);

  useEffect(() => {
    if (pausable) setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [pausable]);

  const go = (dir: number) => {
    if (images.length < 2) return;
    if (pausable) setPlaying(false);
    setSlide((current) => ({
      index: (current.index + dir + images.length) % images.length,
      previousIndex: current.index,
    }));
  };

  useEffect(() => {
    if (images.length < 2 || !playing) return;
    // The first picture holds for its own length of time, so several slideshows
    // on one page can start changing at different beats instead of in step.
    const hold = firstChange.current ? startDelay ?? interval : interval;
    const id = window.setTimeout(() => {
      firstChange.current = false;
      setSlide((current) => ({
        index: (current.index + 1) % images.length,
        previousIndex: current.index,
      }));
    }, hold);
    return () => window.clearTimeout(id);
  }, [images.length, interval, startDelay, index, playing]);

  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{ touchAction: "pan-y" }}
      onTouchStart={(e) => {
        if (!controls) return;
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (!controls) return;
        const start = touchStartX.current;
        touchStartX.current = null;
        if (start == null || images.length < 2) return;
        const dx = (e.changedTouches[0]?.clientX ?? start) - start;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      {images.map((image, i) => {
        const src = typeof image === "string" ? image : image.src;
        const position = typeof image === "string" ? undefined : image.position;
        return (
          <img
            key={src + i}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={loading === "eager" || i === 0 ? loading : "lazy"}
            decoding="async"
            className={`${i === 0 ? "relative" : "absolute inset-0"} w-full h-full ${i === index ? "z-20" : i === previousIndex ? "z-10" : "z-0"} ${i === index && previousIndex >= 0 ? "slideshow-soft-fade" : ""} ${imageClassName}`}
            style={{
              opacity: i === index || i === previousIndex ? 1 : 0,
              animationDuration: `${fadeDuration}ms`,
              ...(position ? { objectPosition: position } : {}),
            }}
          />
        );
      })}

      {pausable && images.length > 1 && (
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="absolute z-30 bottom-4 right-4 bg-background/90 px-3 py-2 text-sm text-foreground"
        >
          {playing ? "pause slideshow" : "play slideshow"}
        </button>
      )}

      {images.length > 1 && controls && (
        <>
          <button
            type="button"
            aria-label="previous image"
            onClick={() => go(-1)}
            className="hidden md:flex absolute z-30 left-4 top-1/2 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full text-foreground/40 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
          >
            <span className="text-lg leading-none">&#8249;</span>
          </button>
          <button
            type="button"
            aria-label="next image"
            onClick={() => go(1)}
            className="hidden md:flex absolute z-30 right-4 top-1/2 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full text-foreground/40 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
          >
            <span className="text-lg leading-none">&#8250;</span>
          </button>
        </>
      )}
    </div>
  );
}
