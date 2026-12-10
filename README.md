# Home Website

![build](https://img.shields.io/github/actions/workflow/status/lucho00cuba/lucho00cuba.github.io/deploy.yaml)
![last commit](https://img.shields.io/github/last-commit/lucho00cuba/lucho00cuba.github.io)
![repo size](https://img.shields.io/github/repo-size/lucho00cuba/lucho00cuba.github.io)

This is the home website of my blog, where I write about my experiences and knowledge in different topics.

This is a Astro-based blog template [here](./ASTRO_TEMPLATE.md).

## Development

Use Node.js 24.24.0 or a newer Node.js 24 security release, and pnpm 11.22.0. Install dependencies with `pnpm install --frozen-lockfile`, start the local server with `pnpm dev`, check types with `pnpm check`, and generate the production site with `pnpm build`. Building requires network access to GitHub for remotely sourced content, including the About page.

The application lives in `src/`, with shared layouts, components and styles in their respective folders. Public interface assets belong in `public/assets/`; older public paths are retained for references in existing posts. See [AGENTS.md](./AGENTS.md) for design and development guidelines.
