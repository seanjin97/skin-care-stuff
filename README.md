# Glass skin

Static skincare reference site: React 19, TypeScript, Vite, Tailwind CSS 4, Node 26 and pnpm 12.26.0.

## Development

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

- GitHub Pages deployment workflow runs on master; build output: dist/.
- Check deployment/build status in GitHub Actions.
- [AGENTS.md](AGENTS.md) indexes the skincare strategy and maintenance rules.

## Site behaviour

- Opens in the Establish tolerance phase on first visit; the former baseline phase is removed and saved baseline selections also open there.
- Saved Build tolerance and Optional pore care selections are kept.
- Establish tolerance: retinol Sunday, recovery Monday, in every browsed week; first retinol night Sunday 6 December 2026.
- Moving to twice weekly is a manual phase change based on tolerance, not the calendar; see [progression](docs/progression.md).
- AM and PM steps are read-only reference; nothing is checked off or recorded.
- Only the selected phase is stored, in browser localStorage; no health data is collected. Dates use the browser timezone.
- Product-strength guidance appears beside the routine: YEOUTH retinol pure-retinol percentage is unconfirmed, so prefer a verified low strength; overnight mask ingredients are unconfirmed. See [products](docs/products.md).
