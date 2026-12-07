# Project architecture

- Keep the three exported gallery photos in `public/portraits/` and use root-relative paths in gallery data so Vercel serves them without Lovable's asset proxy; retain existing asset pointers for earlier deployments.
- Keep the previous slideshow photo fully opaque beneath the incoming fade to avoid background flashes; preload eager slideshow images and respect reduced motion.
- Keep eye-aligned project photos separate from their untouched originals and rebuild them with `scripts/align-joshua-3.py`; a shared eye-registered canvas prevents framing jumps without repainting the artwork.