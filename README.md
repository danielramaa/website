# website

Personal website (<https://danielramaa.com>): [SvelteKit](https://svelte.dev/docs/kit) + Tailwind CSS + [shadcn-svelte](https://shadcn-svelte.com), prerendered to a static site and served from a Cloudflare Worker (Workers Static Assets).

## Commands

| Command                   | Action                                                       |
| ------------------------- | ------------------------------------------------------------ |
| `npx npm@10 install`      | Install dependencies (npm 10, the version Cloudflare uses)   |
| `npm run dev`             | Start the dev server at `localhost:5173`                     |
| `npm run check`           | Type-check and run Svelte diagnostics                        |
| `npm run build`           | Build the static site into `./build/`                        |
| `npm run cf:preview`      | Build + run locally on the Worker runtime (`localhost:8787`) |
| `npm run cv`              | Compile `cv/daniel-rama-cv.tex` into `static/cv/` (LaTeX)    |
| `npm run deploy`          | Build + deploy to Cloudflare manually (`wrangler deploy`)    |

Deploys are automatic: every push to `main` is built and deployed by Cloudflare Workers Builds. For a manual deploy, run `npx wrangler login` first.

See [AGENTS.md](AGENTS.md) for the architecture and project rules.
