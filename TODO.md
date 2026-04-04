# Svelte Integration TODO

## Setup

- [ ] Install `svelte` and `@astrojs/svelte`
- [ ] Add `@astrojs/svelte` to `astro.config.ts`
- [ ] Update `tsconfig.json` if needed for Svelte

## Client-side Components (convert to `.svelte`)

### UI Components

- [ ] `src/components/ui/Tabs.astro` → `Tabs.svelte`
- [ ] `src/components/ui/Omnibar.astro` → `Omnibar.svelte`

### Feature Components

- [ ] `src/components/Settings.astro` → `Settings.svelte`
- [ ] `src/components/Bookmarks.astro` → `Bookmarks.svelte`
- [ ] `src/components/History.astro` → `History.svelte`
- [ ] `src/Popup.astro` → `Popup.svelte`

### Utility Components

- [ ] `src/components/utils/Suggestions.astro` → `Suggestions.svelte`
- [ ] `src/components/utils/Frame.astro` → `Frame.svelte`
- [ ] `src/components/utils/Lethal.astro` → `Lethal.svelte`

## Pages (convert to `.svelte`)

- [ ] `src/pages/index.astro` → `index.svelte` (or keep as `.astro` and embed Svelte)
- [ ] `src/pages/newtab.astro` → `newtab.svelte`
- [ ] `src/pages/ai.astro` → `ai.svelte`
- [ ] `src/pages/gmes.astro` → `gmes.svelte`
- [ ] `src/pages/404.astro` → `404.svelte`

## Keep as-is (do NOT convert)

| File                   | Reason                                |
| ---------------------- | ------------------------------------- |
| `src/Layout.astro`     | Keep as Astro (good for shell/layout) |
| `src/styles.css`       | CSS stays as-is                       |
| `src/data/themes.css`  | CSS stays as-is                       |
| `src/data/settings.ts` | Config stays as-is                    |
| `src/utils/lethal.ts`  | Logic stays as TypeScript             |
| `src/utils/gmes.ts`    | Logic stays as TypeScript             |
| `src/utils/fetch.ts`   | Logic stays as TypeScript             |
| `public/*`             | Static assets stay as-is              |
| `index.js`             | Express server stays as-is            |
