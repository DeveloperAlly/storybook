# Storybook

Storybook turns a couple's real moments into an illustrated cartoon book. This repo holds the
proof-of-concept front end. It is built one screen at a time; each increment waits for approval.

## Run

```bash
npm ci
npm run dev        # app on the mock API (default)
npm run check      # typecheck, ESLint, Stylelint, duplicate check, Vitest
npm run build      # static dist/ (relative paths, hash routing, entry inlined)
npm run e2e        # Playwright: Home at 360 and 1280 px, overflow, axe
npm run ladle      # component catalogue
npm run api:gen    # regenerate src/api/generated from openapi/storybook.yaml
```

`VITE_API_MODE=mock|real` and `VITE_API_BASE_URL` (see `.env.example`) are the only API switch.

## Layers

| Folder | Holds | May import |
| --- | --- | --- |
| `openapi/storybook.yaml` | The API contract (OpenAPI 3.1) | |
| `src/api` | Generated types, the typed client (injectable fetch), query hooks | api |
| `src/mocks` | In-process mock fetch, handlers, fixtures typed by the spec | api, theme |
| `src/theme` | Token names, theme files, ThemeScope / AppThemeProvider | theme |
| `src/ui/primitives` | Button, Text, Heading, Stack, Card, ImageSlot, Field, Select, Toggle, Badge | primitives, theme |
| `src/ui/composites` | AppHeader, AppThemeToggle, SectionIntro, StepList, Pager | composites, primitives, theme |
| `src/features` | `book` (book.json renderer), `sample-book` | features, ui, theme, api |
| `src/screens` | Screens compose only; no screen imports another | features, ui, theme, api |
| `src/app` | Composition root: providers, routes, mock or real transport | everything |

ESLint enforces the table (eslint-plugin-boundaries), bans inline `style` props and bans `fetch`
outside `src/api`. Stylelint bans raw colours, px/rem/em sizes and literal font families outside
`src/theme`. Every visual value is a design token written by a theme file.

## Replacing the sample cover

The Home sample book's cover slot is reserved for `klein_S1_flat_M1_v2photos`. Replace
`src/mocks/assets/sample-cover.jpg` with that image (same file name) and rebuild.
