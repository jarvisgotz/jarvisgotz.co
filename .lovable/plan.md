# Portraits page layout

## Goal
Replace the current placeholder `/portraits` page with a clean, high-end gallery that presents ~15 portrait paintings clearly, keeps the existing off-white/minimal aesthetic, and weaves paragraphs of text through the page.

## Design decisions (confirmed)
- **Layout:** masonry/grid gallery — images in a responsive grid, not alternating full-width sections.
- **Image shapes:** roughly half vertical, half square.
- **Interaction:** clicking any portrait opens a larger lightbox-style view with a caption.
- **Text:** intro paragraph at the top plus short captions/section copy throughout; wording kept minimal and in first-person small caps to match the rest of the site.

## What will be built
1. **Dummy image set**
   - Create ~15 simple, solid-colour placeholder images (no AI-generated paintings).
   - Mix of vertical and square crops so the layout reflects the final content.

2. **Portraits page (`src/routes/portraits.tsx`)**
   - Keep the existing masthead styling (`portraits` title + gold divider).
   - Add an introductory paragraph below the divider.
   - Render a responsive masonry/grid of portrait cards.
   - Each card shows the painting large, with a small caption/title underneath.
   - Ensure generous spacing and a refined hover state consistent with the site.

3. **Lightbox component**
   - New `src/components/Lightbox.tsx`.
   - Opens when a portrait is clicked.
   - Shows the image at full resolution with a caption and a close control.
   - Keyboard accessible (Esc to close) and swipeable on mobile.

4. **Responsive behaviour**
   - Mobile: fewer columns, full-bleed images, readable text size.
   - Tablet/desktop: larger images, multi-column grid, preserved whitespace.

5. **Data structure**
   - Add a `portraits` array in `src/lib/gallery.ts` (or a new `src/lib/portraits.ts`) so the real paintings can be swapped in later without touching layout code.

## Out of scope
- No backend or form changes.
- No new navigation tabs or route renames.
- Real client images will be swapped in by the user later; this plan only produces the layout example with solid-colour dummies.
