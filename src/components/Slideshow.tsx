import { useEffect, useRef, useState } from "react";

type SlideshowProps = {
  images: string[];
  alt: string;
  className?: string;
  imageClassName?: string;
  interval?: number;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
};

export function Slideshow({
  images,
  alt,
  className = "",
  imageClassName = "",
  interval = 4000,
  width,
  height,
  loading = "lazy",
}: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (images.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      interval,
    );
    return () => window.clearInterval(id);
  }, [images.length, interval, index]);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + images.length) % images.length);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ touchAction: "pan-y" }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        if (start == null || images.length < 2) return;
        const dx = (e.changedTouches[0]?.clientX ?? start) - start;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      {images.map((src, i) => (
        <img
          key={src + i}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={i === 0 ? loading : "lazy"}
          className={`${i === 0 ? "" : "absolute inset-0"} w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${imageClassName}`}
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="previous image"
            onClick={() => go(-1)}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full text-foreground/40 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
          >
            <span className="text-lg leading-none">&#8249;</span>
          </button>
          <button
            type="button"
            aria-label="next image"
            onClick={() => go(1)}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full text-foreground/40 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
          >
            <span className="text-lg leading-none">&#8250;</span>
          </button>
        </>
      )}
    </div>
  );
}
