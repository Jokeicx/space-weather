# space-weather

Learning project: displays space weather data from NOAA SWPC using React and TypeScript.
Non-commercial, for learning only.

## Requirements

- Node 24
- npm 11

Both are declared in `engines` in `package.json`, and `.npmrc` sets `engine-strict=true`, so npm refuses to install with other major versions.

TypeScript stays on 6.0.x because typescript-eslint does not support TypeScript 7 yet.

## Getting started

```node
npm ci
npm run dev
```

The dev server runs under `http://localhost:5173/space-weather/` because of the `base` path (see Deployment).

## Scripts

| Script                 | What it does                                     |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | start the Vite dev server                        |
| `npm run build`        | type-check with `tsc -b`, then build into `dist` |
| `npm run preview`      | serve the production build locally               |
| `npm test`             | run the Vitest tests once                        |
| `npm run lint`         | run ESLint                                       |
| `npm run format`       | format all files with Prettier                   |
| `npm run format:check` | check formatting without changing files          |
| `npm run check`        | format check, lint, tests, build (same as CI)    |

Run `npm run check` before every commit.

## Data sources

All data comes from the NOAA Space Weather Prediction Center (SWPC) and is requested directly from the browser. There is no backend.

- Planetary Kp index: `products/noaa-planetary-k-index.json`
- Real-time solar wind: `json/rtsw/rtsw_wind_1m.json`
- Real-time magnetic field: `json/rtsw/rtsw_mag_1m.json`

All three are served from `https://services.swpc.noaa.gov/`. NOAA therefore sees the IP address of every visitor.

## Privacy and security

- No cookies, no local storage, no analytics, no advertising.
- Fonts are self-hosted via Fontsource. There are no external scripts or fonts.
- The production build adds a Content Security Policy as a `<meta>` tag (GitHub Pages cannot set HTTP headers). The page may only connect to `services.swpc.noaa.gov`.
- The production build also sets the referrer policy to `no-referrer`.
- `<meta name="robots" content="noindex">` asks search engines not to index the site.

The policy is added by a small Vite plugin in `vite.config.ts` and applies to the build only, because the dev server needs inline scripts.

## Continuous integration and deployment

`.github/workflows/ci.yml` runs on every pull request and every push to `main`:

1. `check` job: install with `npm ci`, then format check, lint, tests and build.
2. `deploy` job (push to `main` only, after `check` succeeded): publish `dist` to GitHub Pages.

GitHub Pages serves the site under `/space-weather/`, so `base` in `vite.config.ts` is set to that path. In the repository settings, Pages must use the source "GitHub Actions".

## Project structure

- `src/lib`: types, conversion from NOAA data, formatting and HTTP helpers, with tests next to the code
- `src`: React components (`Hero`, `KpCard`, `WindPanel`, `MagPanel`) and `App.tsx`
- `src/styles`: design tokens and storm level colors

## Commit conventions

Format: `type: short description`

| Type           | Use for                                     |
| -------------- | ------------------------------------------- |
| `feat`         | new feature visible to users of the site    |
| `fix`          | bug fix                                     |
| `test`         | tests added or changed                      |
| `refactor`     | code restructured, behavior unchanged       |
| `docs`         | documentation only                          |
| `style`        | formatting only                             |
| `perf`         | performance improvement                     |
| `build` / `ci` | build configuration / automated checks      |
| `chore`        | maintenance: packages, configuration, setup |

Rules:

- English, lowercase, no period at the end
- Imperative mood ("add", "fix", "extract")
- One commit, one concern. If a change has two types, make two commits (`git add -p`)

Examples:

- `feat: show storm level on kp card`
- `fix: handle empty api response`
- `refactor: extract generic groupBy`

Read the history with `git log --oneline`.
