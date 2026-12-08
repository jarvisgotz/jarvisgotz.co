import { Link, useLocation, useRouter } from "@tanstack/react-router";

/** Only an in-site gallery visit has a gallery position to return to. */
export function openedFromGallery(state: unknown): boolean {
  return (
    typeof state === "object" &&
    state !== null &&
    "fromGallery" in state &&
    state.fromGallery === true
  );
}

export function GalleryBackLink({ className }: { className: string }) {
  const router = useRouter();
  const location = useLocation();

  return (
    <Link
      to="/"
      className={className}
      aria-label="back to gallery"
      onClick={(event) => {
        if (
          !openedFromGallery(location.state) ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        router.history.back();
      }}
    >
      &larr; back
    </Link>
  );
}
