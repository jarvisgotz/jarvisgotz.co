# Project architecture

- Keep the uploaded display font converted to WOFF2 in `public/fonts/`, scoped through the home-name token only; self-hosting keeps it portable to independent deployments without changing other typography.

- Keep the three exported gallery photos in `public/portraits/` and use root-relative paths in gallery data so Vercel serves them without Lovable's asset proxy; retain existing asset pointers for earlier deployments.
- Keep the previous slideshow photo fully opaque beneath the incoming fade to avoid background flashes; preload eager slideshow images and respect reduced motion.
- Keep eye-aligned project photos separate from their untouched originals and rebuild them with `scripts/align-joshua-3.py`; a shared eye-registered canvas prevents framing jumps without repainting the artwork.
- Distribute home gallery tiles one at a time across responsive columns (one, two or three by width) rather than CSS multi-column flow, so the first two tiles stay side by side; keep the single-column list as the pre-hydration render so server and client markup match.
- Keep wall-free round canvas slides as transparent webps under `public/portraits/joshua-1/`, sharing the finished cutout’s alpha contour; `scripts/cut-joshua-1.py` turns, slides and eases only the rim of each photo outward so it registers with the finished one and extends only the missing rim, keeping the source artwork untouched so the fade neither jumps nor repaints the sitters, and `scripts/test-joshua-1-registration.py` guards that pairing.
- Use explicit stable painting slugs in gallery and viewer links; redirect legacy numeric-ID addresses permanently to preserve bookmarks without changing page layouts.
- Every painting opens a `/project/<slug>` page; `/view/<slug>` and `/view/on-canvas/<slug>` redirect permanently so old links keep working.
- Keep hero slideshow photos cropped to their painted canvas with no wall margin at the edges, and let a slide carry its own vertical framing when a fullscreen crop would otherwise clip the sitters; `scripts/test-hero-edges.py` guards the pink canvas.
- Reuse one ordered image list for matching tile and project carousels; project slideshows follow the artwork aspect and preserve optional width limits so replacement photos do not change framing.
- Keep small supporting project photos in an optional miniGallery separate from main gallery and tile images so additions do not alter slideshow rotation; ship optimized exports in public with retained asset pointers for portable hosting.