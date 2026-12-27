# Design and accessibility checklist

Judge the rendered site, not the SCSS alone.

- **Widths:** phone (about 320 to 375px), 600px, the 768px header
  breakpoint, and a laptop. No clipped text and no sideways scrolling.
- **Themes:** both light and dark. The toggle is in the header and in the
  mobile drawer, and dark is the default.
- **Consistency:** spacing, type, and color follow the SCSS in `src/scss`.
  Flag one-off inline styles.
- **Accessibility:** contrast, visible focus, keyboard reach (menu button,
  drawer links, theme toggle), image alt text, heading order.
- **Motion:** react-spring animations in the hero and drawer are well paced
  and respect `prefers-reduced-motion`.
- **Cues:** only clickable things have hover or pointer cues.
