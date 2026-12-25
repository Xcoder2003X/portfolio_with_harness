# "Agents building live" effect

As the visitor scrolls, each section looks like it is being built by agents.

## Sequence per section
1. Dashed wireframe boxes show where the blocks will go.
2. One or two cursors with name tags (Design agent, Code agent, Content agent) fly in on curved paths.
3. A cursor selects a box, shows a selection outline, and the real block snaps in.
4. Headings type in; images wipe in.
5. Cursors leave and the outlines disappear.

## Rules
- Start when the section is about 30% visible. Play once. Under 2.5 s per section.
- One reusable component: <BuildSection>. Blocks declare their order with a data-build attribute.
- Use IntersectionObserver and the Web Animations API, or the Motion library.
- Cursors aim at the real position of each block, measured at run time.
- Animate only transform, opacity and clip-path. No layout shift.
- Content is always in the DOM, so search engines and screen readers get it.
- Cursors are aria-hidden and never block clicks (pointer-events: none).
- prefers-reduced-motion: show the finished page, no cursors.
- Under 640px: one cursor, shorter paths.
- Fast scroll or anchor link: finish the section instantly.
- Offer a "Skip animation" button.