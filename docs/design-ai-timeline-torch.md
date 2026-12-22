# AI discovery, experience journey and torch interaction

Branch: `design/ai-timeline-torch`. Release is tracked in PR #14. The owner authorized merge to main and the
existing Pages deployment after checks pass.

- Navigation Ask AI and hero Ask Himanshu AI use distinct filled treatments,
  decorative spark icons and concise supporting copy. Both light and dark themes
  retain contrasting labels. Repository-prefixed URLs are preserved.
- Experience is a semantic ordered timeline, latest first, with a connected rail,
  reading-position progress, chapter markers and expandable supporting details.
  Shared professional dates and descriptions are unchanged. The printed résumé
  remains a separate view. Desktop introduces a sticky overview; smaller widths
  use one continuous column.
- A warm radial light with soft falloff follows mouse movement. Near the portrait,
  a masked colour layer catches the light; hovering the portrait transitions the
  full image to colour. Outside it, the portrait returns to monochrome.
- The torch processes at most one queued animation frame per pointer/scroll event,
  without an idle animation loop or per-frame React state updates. Listeners and
  frames are cleaned up on unmount. Keyboard Tab/Escape restores the standard
  cursor; a visible Torch on/off control lets visitors disable the effect.
- Touch devices and reduced-motion preferences use a standard cursor and full-colour
  portrait. Reduced motion also uses a static timeline rail. Torch overlays ignore
  pointer input and are excluded from print and the accessibility tree.

## Review

35 frontend/content tests pass, including mouse tracking, portrait activation,
keyboard fallback, opt-out, cleanup, touch and reduced-motion coverage. The
repository-prefixed CI production build, generated metadata test and artifact
checks pass. Browser checks used an isolated Chrome profile via local DevTools
because the shared browser connector was unavailable.

Actual Chrome interaction confirmed monochrome away from the portrait and colour
on hover, a visible torch, keyboard reset, theme switching, opening timeline details,
scroll progress, and touch/reduced-motion fallback. Light/dark screenshots were
visually reviewed. Widths 320, 390, 768, 1024 and 1440 were checked for page and
navigation overflow. Tablet navigation wrapping and sticky-flow issues found during
review were corrected. These checks are not a WCAG conformance certification.
