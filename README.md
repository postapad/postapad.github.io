# Postapad site

Public website for Postapad: a landing page and the user manual. Built with
[Astro](https://astro.build) and [Starlight](https://starlight.astro.build).
English lives at `/`, Korean at `/ko/`.

## Run

    npm ci
    npm run dev       # local dev server
    npm run build     # static build into dist/
    npm run preview   # serve the build
    npm run check     # build + link check + Korean parity, external-request, privacy and commit-message checks
    npm run check:requests  # opens every page in a browser (needs playwright-core, CI installs it)
    git config core.hooksPath scripts/hooks   # optional: checks commit messages as you commit

Requires Node (see `.nvmrc`). Pages must not load anything from other hosts;
`npm run check` enforces this.

## Deploy

Pushes to `main` are checked and published to GitHub Pages by
`.github/workflows/site.yml` (repository setting: Pages source = GitHub Actions).
Pull requests run the checks only.

## License

MIT, see `LICENSE`.
