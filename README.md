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
    npm run demo:build      # build the app demo into public/demo/ (served at /demo/)
    npm run check:requests  # opens every page and every demo scene in a browser (run the demo build first)
    git config core.hooksPath scripts/hooks   # optional: checks commit messages as you commit

Requires Node (see `.nvmrc`). Pages must not load anything from other hosts;
`npm run check` enforces this.

## The app demo

The interactive figures in the manual open a real build of the app at `/demo/`. The app commit it is built from is
pinned in `demo.lock.json`.

- `npm run demo:build` fetches the pinned commit (the app repository uses SHA-256 object ids, so plain `git`), runs
  `npm ci` and the app's `build:demo`, and copies the result to `public/demo/` (git-ignored). Builds are cached per
  commit in `.demo-cache/` (git-ignored); CI caches the same folder.
- `npm run demo:bump` moves the pin to the head of the app's `main` (`-- --branch <name>` for another branch,
  `-- --commit <id>` for a commit). Look at the demo before committing a new pin.
- `DEMO_SOURCE=<path to an app checkout> npm run demo:build` builds that checkout instead of the pin, to try an
  unpushed app change. It uses the checkout's own `node_modules` when they exist.
- The daily CI run prints how far the pin is behind the app's `main`.

## Deploy

Pushes to `main` are checked and published to GitHub Pages by
`.github/workflows/site.yml` (repository setting: Pages source = GitHub Actions).
Pull requests run the checks only.

## License

MIT, see `LICENSE`.
