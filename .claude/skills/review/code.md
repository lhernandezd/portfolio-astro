# Code checklist

- **Islands boundary:** `.astro` for static content, `.jsx` with `client:*`
  only for stateful or animated pieces. Flag JavaScript shipped for content
  that doesn't need it.
- **Reuse:** use `WorkCard.astro`, `EducationCard.astro`,
  `ProjectCard.astro`, and `CustomLink.astro` instead of bespoke markup.
- **Correctness:** hook dependency arrays, data shapes matching what the
  card components expect, broken links and anchors, `trailingSlash:
  "always"` in `astro.config.mjs`.
- **Performance:** unnecessary client JavaScript, images that bypass
  `astro:assets`, needless re-renders in the React islands.
- **Conventions:** `.claude/rules/astro-conventions.md` and
  `.claude/rules/code-style.md`.

Skip style nits that prettier or eslint already catch.
