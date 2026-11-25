# Reason2Relight — project page

Source of the project page served at <https://jonathsch.github.io/reason2relight/>.
Built with [Astro](https://astro.build) + MDX + Tailwind CSS v4, following the layout of the
BecomingLit page (itself a port of Roman Hauksson's academic project Astro template).

## Develop

```bash
npm install
npm run dev       # http://localhost:4321/reason2relight/
npm run build     # static site -> dist/
npm run preview   # serve dist/
```

Requires Node >= 22.22.

## Layout

| path | what |
|---|---|
| `src/pages/index.mdx` | the page: title, authors, links, sections |
| `src/layouts/Layout.astro` | `<head>` metadata (from the MDX frontmatter) and footer |
| `src/components/` | `Header`, `Authors`, `Links`, `Section`, `Figure`, `Video`, `Image`, `YouTubeVideo`, `Placeholder` |
| `src/styles/global.css` | Tailwind import + base typography |
| `public/` | media (videos, images, thumbnail); reference them by path relative to `public/` |

- `Video` / `Image` take paths relative to `public/` (e.g. `src="teaser.mp4"`) and add the
  `/reason2relight` base automatically (`src/lib/paths.ts`).
- Link icons are Iconify names (`ri:*`, `simple-icons:*`) rendered by `astro-icon`.
- Interactive widgets (e.g. relighting sliders) can be added later as React/vanilla islands.

## Deploy

`.github/workflows/deploy.yml` builds and deploys on every push to `gh-pages`, **but only once
the repository is public** (a manual *Run workflow* from the Actions tab deploys regardless).
One-time setup: *Settings → Pages → Source: GitHub Actions*.
