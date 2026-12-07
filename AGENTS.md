# Project architecture

- Keep the three exported gallery photos in `public/portraits/` and use root-relative paths in gallery data so Vercel serves them without Lovable's asset proxy; retain existing asset pointers for earlier deployments.