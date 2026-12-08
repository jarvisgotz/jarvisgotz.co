import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

/**
 * Back button should put a visitor back where they were reading, not at the top.
 *
 * The router already tries to do this, but it restores the position while the
 * arriving page is still the page being left behind, so the browser clips the
 * number to the shorter document and the visitor lands partway down. This hook
 * keeps the position the visitor had reached and keeps asking for it until the
 * page is tall enough and its layout has stopped moving.
 */

const STORAGE_KEY = "jarvisgots-scroll-positions";
/** Stop asking once the layout has been still for this many frames. */
const STABLE_FRAMES = 8;
/** Give up after this many frames so nothing can fight the visitor forever. */
const MAX_FRAMES = 150;
/** Anything below this is close enough to the top to leave alone. */
const MIN_POSITION = 2;

/** Keys the browser uses to move the page by itself. */
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "Page Up",
  "Page Down",
  "Home",
  "End",
  " ",
]);

let traversing = false;

if (typeof window !== "undefined") {
  // A back/forward press is the only time a visitor expects to land where they
  // last were, so mark it before the router reacts to the same event.
  window.addEventListener(
    "popstate",
    () => {
      traversing = true;
    },
    { capture: true },
  );
}

function readPositions(): Record<string, number> {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, number>)
      : {};
  } catch {
    return {};
  }
}

function savePosition(pathname: string, y: number) {
  try {
    const positions = readPositions();
    positions[pathname] = y;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // No storage available: the page simply opens at the top.
  }
}

export function useScrollMemory() {
  const location = useLocation();
  const { pathname } = location;
  // A fresh key for every navigation, so the restore below runs even when the
  // address itself does not change.
  const navigationKey = location.state?.key ?? location.href;

  // Remember where the visitor got to on this page.
  useEffect(() => {
    let frame = 0;
    let last = Math.round(window.scrollY);
    const write = () => {
      frame = 0;
      const y = Math.round(window.scrollY);
      if (y === last) return;
      last = y;
      savePosition(pathname, y);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // After a back/forward press, ask for the saved position until it sticks.
  useEffect(() => {
    if (!traversing) return;
    traversing = false;

    const target = readPositions()[pathname];
    if (typeof target !== "number" || target < MIN_POSITION) return;

    let raf = 0;
    let frames = 0;
    let stable = 0;
    let lastHeight = -1;
    let done = false;

    const stop = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", onKeyDown);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) stop();
    };

    const step = () => {
      const height = document.documentElement.scrollHeight;
      stable = height === lastHeight ? stable + 1 : 0;
      lastHeight = height;
      if (Math.abs(window.scrollY - target) > 1) window.scrollTo(0, target);
      frames += 1;
      const arrived = Math.abs(window.scrollY - target) <= 1;
      if (frames >= MAX_FRAMES || (stable >= STABLE_FRAMES && arrived)) {
        stop();
        return;
      }
      raf = requestAnimationFrame(step);
    };

    // The visitor taking over ends the restore immediately.
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    raf = requestAnimationFrame(step);

    return stop;
  }, [navigationKey, pathname]);
}
