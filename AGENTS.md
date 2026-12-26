# Discord UI

A library of Discord's interface as React components, and the site that documents it.

- Every component is one raw piece. Never add ready-made modals, menus, settings pages or screens.
- Copy the stock Discord client only, never a client mod, a theme or custom CSS. Pictures are Discord's own files.
- A component lives in `components/<group>/<name>` with `index.tsx`, `meta.json`, `docs.md` and `examples`. Import it as `#components/<name>`.
- The comment above a prop is its text in the docs, so write it for readers of the docs.
- Colors come from the `dc-*` tokens in `styles/theme.css`.
- Never write how many components or groups there are.
- Before a commit, run `bun run check`, `bun run lint`, `bun run typecheck` and `bun run test`.
