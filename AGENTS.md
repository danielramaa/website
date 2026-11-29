# AGENTS.md

Guidance for AI coding agents working in this repository.

## Overview

Personal website (<https://danielramaa.com>) built with **SvelteKit 3** (Svelte 5, runes) + **Tailwind CSS 4** + **shadcn-svelte** (Bits UI) + **Lucide** icons, deployed as a **fully static site** on a Cloudflare Worker using Workers Static Assets.

- Every page is prerendered by `@sveltejs/adapter-static` into `build/`; the Worker (configured in `wrangler.jsonc`) only serves those files. There is no server-side code and no Cloudflare adapter: keep it that way unless the user explicitly asks for SSR.
- Client-side rendering stays on (hydration + client-side navigation), so interactive shadcn-svelte/Bits UI components can be used.
- All code, file names, identifiers and site content are in **English**.

Planned features and ideas are tracked in `IDEAS.md` (local only, gitignored, so it may not exist in every checkout); tick items off there when they're implemented.

## Commands

- `npm run dev` — Vite dev server at `localhost:5173`. As an agent, run it in the background and stop it when done.
- `npm run build` — prerender the site into `build/`
- `npm run check` — `svelte-kit sync` + `svelte-check` (types and Svelte diagnostics). Together with `build`, this is the main correctness check (there are no tests or linter in the repo)
- `npm run preview` — serve `build/` with Vite
- `npm run cf:preview` — build, then serve `build/` through the real Worker runtime via `wrangler dev` (port 8787); use it to verify Worker behaviour: 404 status, trailing-slash redirects, Content-Type of static files
- `npm run og` — rebuild `static/og.jpg` (the 1200×630 social card) with `scripts/build-og.mjs`; it lays the card out in HTML/CSS and captures it with headless Chrome (needs Chrome/Chromium; set `CHROME_PATH` if it isn't on the PATH)
- `npm run cv` — compile the CV from LaTeX (`scripts/build-cv.sh`): runs `pdflatex` on `cv/daniel-rama-cv.tex` into `cv/build/` (gitignored) and copies the PDF to `static/cv/daniel-rama-cv.pdf`. Run it after editing the `.tex`; it warns if lines overflow the margin
- `npm run deploy` — build + `wrangler deploy` (manual deploy to production; normally not needed, see Deploy; only run when asked)
- Installing or updating dependencies: **always with npm 10** — `npx npm@10 install` / `npx npm@10 install -D <pkg>` (see Project rules)

## Deploy

- **Automatic via Cloudflare Workers Builds** (Git integration with `danielramaa/website`): every push or merge to `main` builds (`npm run build`) and deploys (`npx wrangler deploy`) to production. A merge to `main` is a release, so never push to `main` without being asked.
- Other branches get **preview builds** with their own preview URL, without touching production. The usual flow is feature branch → `develop` → PR → `main`.
- Build image: Node 24 (pinned with `.node-version`; Workers Builds ignores `engines`), npm 10, `npm clean-install`. **It has no LaTeX**, which is why the CV PDF is committed.

## Architecture

- **Routing:** file-based in `src/routes/` (`+page.svelte`, `+page.ts`). `src/routes/+layout.ts` sets `prerender = true` and `trailingSlash = 'always'` (`/projects/` → `build/projects/index.html`, matching the Worker's `auto-trailing-slash`). SvelteKit options live in `vite.config.ts` (`sveltekit({ adapter, paths: { relative: false } })`); there is no `svelte.config.js` in SvelteKit 3.
- **Imports:** `src/lib/` is imported as `#lib/...` (subpath imports in `package.json`; `$lib` no longer exists in SvelteKit 3). `$app/stores` is removed; use `page` from `$app/state`.
- **Layout and page metadata:** `src/routes/+layout.svelte` renders the header, breadcrumbs, main column and footer, and owns the `<head>` tags. Each page returns its metadata from the `load` in its `+page.ts` (typed as `App.PageData` in `src/app.d.ts`): `title`, `description`, `wide` (wider column, used by the CV page), `breadcrumbs` (override the trail) and `noindex`. Defaults live in `src/lib/site.ts`. The layout reads them from `page.data`, so they also update on client-side navigation.
- **Header, footer, mobile menu:** `src/lib/components/site-header.svelte`, `site-footer.svelte`. Below `sm` the header shows a menu button (`mobile-nav.svelte`) that opens a shadcn Sheet (`mobile-nav-sheet.svelte`). The sheet is loaded with `import()` only when the button is hovered, focused or clicked, so Bits UI is not part of the initial JS. Page links are in `src/lib/components/nav-links.ts`.
- **Breadcrumbs (required on every page except home):** the layout builds the `Home / ...` trail from the URL with `crumbsFromPath()` (`src/lib/breadcrumbs.ts`) and renders it with the shadcn Breadcrumb; segment labels are title-cased, with exceptions in `CRUMB_LABELS` (e.g. `cv` → `CV`). A page can override the trail with `breadcrumbs` in its load. Don't add separate "Back to home" links.
- **404 and errors:** `src/routes/404/` (`trailingSlash = 'never'`) is prerendered as `build/404.html`, which the Worker serves with status 404 for unknown URLs (`not_found_handling: "404-page"`). Its title, breadcrumb and `noindex` are fixed in its load because that HTML is hydrated at arbitrary URLs. Links to unknown routes are not handled by the client router (it falls back to a normal request, so the Worker answers 404). `+error.svelte` (same look, via `not-found.svelte`) covers errors in existing routes.
- **SEO:** the layout adds `<link rel="canonical">` and `og:url` (absolute URL with trailing slash), Open Graph tags (`og:image` = `static/og.jpg`, 1200×630) and `twitter:card="summary_large_image"`. The home page has no title of its own, so it uses `DEFAULT_TITLE` ("Daniel Rama"). Pages with `noindex` get no canonical/`og:url`. `src/routes/sitemap.xml/+server.ts` prerenders `build/sitemap.xml` from `SITEMAP_PATHS`; `static/robots.txt` points to it.
- **Styling:** Tailwind v4 is configured in CSS: `src/routes/layout.css` (imported by the root layout) has `@import "tailwindcss"`, `@plugin "@tailwindcss/typography"` and the shadcn-svelte theme tokens (`--background`, `--foreground`, ...; use classes like `bg-background`, `text-muted-foreground`, `border-border`). The site is **always dark**: `<html class="dark">` is fixed in `src/app.html`. The Inter font is self-hosted via `@fontsource-variable/inter`.
- **Components:** shadcn-svelte components live in `src/lib/components/ui/` and are added with the CLI (`components.json`, preset `vega`); site components are in `src/lib/components/`. Text with Markdown-like formatting (the "About me" text in `src/lib/content/intro.svelte`) is plain HTML inside a `prose` wrapper (no mdsvex).
- **Shared data:** social links (with their icon components), affiliation logo links (Formula Student FEUP, NIFEUP; logos in `static/logos/`), the CV URL and the CV download name live in `src/lib/data/links.ts`; site URL, names, default metadata, OG image and sitemap pages in `src/lib/site.ts`.
- **Images:** the profile photo (`src/lib/assets/profile.webp`) goes through `@sveltejs/enhanced-img` (`<enhanced:img>`, avif/webp/jpg at 1x/2x/3x, built with sharp). It is the main above-the-fold image: eager, `fetchpriority="high"`. Files in `static/` are served as-is.
- **CV:** the source of truth is `cv/daniel-rama-cv.tex` (kept outside `static/` so it isn't published). `npm run cv` generates `static/cv/daniel-rama-cv.pdf`, which is committed and served as a static file; never edit the PDF directly. `src/routes/cv/+page.svelte` embeds it with `<object>` (with fallback links inside) from `sm` up, and always offers "Open in new tab" and "Download PDF" (saved as "Daniel Rama - CV.pdf"). To update the CV: edit the `.tex`, run `npm run cv`, commit both files.

## Project rules

Learned during the Astro → SvelteKit migration; follow them on every change.

- **Lockfile with npm 10, and `npm ci` must pass.** Cloudflare installs with npm 10 (`npm clean-install`). Install and update dependencies only with `npx npm@10 install ...`, never with a newer local npm. After any change to `package.json` or `package-lock.json`, run `npx npm@10 clean-install`: it must succeed. (Example of why: `@types/node@^24` is a direct devDependency because otherwise wrangler hoists `@types/node@18`, which conflicts with Vite's peer range and makes `npm ci` fail.)
- **Icons are imported by path, never from the package barrel:** `import Mail from '@lucide/svelte/icons/mail'`, `import IconBrandGithub from '@tabler/icons-svelte-runes/icons/brand-github'`. The barrels compile thousands of icons (much slower builds). Lucide has no brand icons, so brand logos come from Tabler (outline, same grid and stroke as Lucide). Pass `aria-hidden="true"` to decorative icons (Tabler does not set it).
- **Never run `npm audit fix --force`.** The known moderate advisories come from `@tailwindcss/typography` (build-only, via `postcss-selector-parser`); `--force` would downgrade it.
- **`shadcn-svelte add`:** it asks to overwrite existing components it depends on, even with `-y`. While the components in `src/lib/components/ui/` are unmodified, use `npx shadcn-svelte@latest add <component> -y -o --no-deps-install`, then `npx npm@10 install`, and check that `git diff src/lib/components/ui/` shows only new files. **If any `ui/` component is ever customized, stop using `-o`**: answer the prompts and review the diff by hand.
- **`runed` override:** `package.json` has `"overrides": { "runed": { "@sveltejs/kit": "$@sveltejs/kit" } }`. bits-ui depends on `runed` 0.35, which declares SvelteKit 2 as an optional peer, so npm installed a nested, never-bundled SvelteKit 2 copy that `npm audit` flagged. **Remove the override once bits-ui depends on `runed` ≥ 0.38** (which accepts SvelteKit 3), then run `npx npm@10 install` and `npx npm@10 clean-install`.
- **Sitemap is a fixed list:** when adding a page, add its path (with trailing slash) to `SITEMAP_PATHS` in `src/lib/site.ts`. Pages with `noindex` are never listed. Prerendering fails on broken internal links, which helps catch missing pages.
- **`static/og.jpg` must be regenerated if the profile photo (or the card text) changes:** run `npm run og` and commit the image. It is a 1200×630 JPEG (1.91:1 for LinkedIn/Facebook/X large cards; never AVIF/WebP): dark background, photo in a circle, name and a short line in Inter. The script uses headless Chrome because the Inter font is WOFF2-only, which sharp cannot render. Keep `OG_IMAGE` in `src/lib/site.ts` in sync with the size.
- **Increment the `?v=` of `og:image` every time `static/og.jpg` changes:** LinkedIn (and other networks) cache the image by its URL, so a new image under the same URL keeps showing the old one. Bump `OG_IMAGE_VERSION` in `src/lib/site.ts` (`og:image` becomes `https://danielramaa.com/og.jpg?v=<n>`) in the same commit as the new image.
- **Components in `src/lib/components/ui/` are not hand-optimized:** keep them (and `tailwind-variants` + `cn` in `src/lib/utils.ts`) exactly as the shadcn-svelte CLI generates them, so future `add`s keep fitting. Put site-specific helpers elsewhere (e.g. `src/lib/url.ts`).
- **No AI attribution in commits or pull requests:** never add `Co-Authored-By` trailers or any other line attributing the work to Claude (or another AI tool) in commit messages or pull request descriptions.
- **Always dark, without mode-watcher:** no theme toggle, no theme script, no `prefers-color-scheme`; `class="dark"` stays fixed on `<html>`.

## Documentation

- SvelteKit: <https://svelte.dev/docs/kit> (SvelteKit 3: <https://svelte.dev/docs/kit/migrating-to-sveltekit-3>)
- Svelte 5: <https://svelte.dev/docs/svelte>
- Tailwind CSS: <https://tailwindcss.com/docs>
- shadcn-svelte: <https://shadcn-svelte.com/docs>
- Lucide (Svelte): <https://lucide.dev/guide/svelte>
- Cloudflare Workers Static Assets: <https://developers.cloudflare.com/workers/static-assets/>
