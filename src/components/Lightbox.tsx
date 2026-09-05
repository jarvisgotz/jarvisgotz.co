import { useEffect, useRef, useState } from "react";
import {
  TransformWrapper,
  TransformComponent,
  type ReactZoomPanPinchRef,
} from "react-zoom-pan-pinch";
import type { PortraitItem } from "@/lib/portraits";

type LightboxProps = {
  item: PortraitItem | null;
  isOpen: boolean;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
};

export function Lightbox({
  item,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const transformRef = useRef<ReactZoomPanPinchRef | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, onNext, onPrev]);

  // Reset zoom whenever the image changes so the next portrait starts at 1x.
  useEffect(() => {
    transformRef.current?.resetTransform();
    setScale(1);
  }, [item?.id]);

  if (!isOpen || !item) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    // While zoomed in, swiping should pan the image, not change slides.
    if (scale > 1.05) return;
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start == null) return;
    const dx = (e.changedTouches[0]?.clientX ?? start) - start;
    if (Math.abs(dx) < 40) return;
    if (dx < 0 && onNext) onNext();
    if (dx > 0 && onPrev) onPrev();
  };

  const handleTransformed = (ref: ReactZoomPanPinchRef) => {
    setScale(ref.state.scale);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 md:top-8 md:right-8 label-uppercase text-muted-foreground hover:text-foreground transition-colors z-10"
        aria-label="close"
      >
        close
      </button>

      {(onPrev || onNext) && (
        <>
          {onPrev && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="hidden md:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full text-foreground/40 hover:text-foreground transition-colors"
              aria-label="previous"
            >
              <span className="text-2xl leading-none">&#8249;</span>
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="hidden md:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full text-foreground/40 hover:text-foreground transition-colors"
              aria-label="next"
            >
              <span className="text-2xl leading-none">&#8250;</span>
            </button>
          )}
        </>
      )}

      <div
        className="flex flex-col items-center justify-center w-full h-full px-6 py-16 md:px-16"
        onClick={(e) => e.stopPropagation()}
      >
        <TransformWrapper
          ref={transformRef}
          initialScale={1}
          minScale={1}
          maxScale={4}
          centerOnInit
          wheel={{ step: 0.2 }}
          pinch={{ step: 0.2 }}
          doubleClick={{ mode: "reset" }}
          onZoom={handleTransformed}
          onPanning={handleTransformed}
          onPinching={handleTransformed}
        >
          <TransformComponent
            wrapperClass="!w-full !h-full !flex !items-center !justify-center"
            contentClass="!w-auto !h-auto"
          >
            <img
              src={item.src}
              alt={item.title}
              className="max-h-[80vh] max-w-full object-contain shadow-2xl"
              draggable={false}
            />
          </TransformComponent>
        </TransformWrapper>
        <div className="mt-6 text-center">
          <p className="heading-section text-foreground">{item.title}</p>
          <p className="label-uppercase mt-2">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
