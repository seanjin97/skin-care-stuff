# Glass skin

A local-first skincare dashboard using React 19, TypeScript, Vite, Tailwind CSS 4 and pnpm 12.26.0. Requires Node 26.x and pnpm 12 (see https://pnpm.io/installation).

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

Deploy the `dist/` directory to any static hosting service after building. No backend, account, or network API is required. Dates follow the browser timezone. Phase selection is manual; checklist history is scoped to date, phase and AM/PM and stored in localStorage. The starting phase is the existing routine. Overnight mask is optional and excluded from required completion counts. Retinol treatment is gated by user confirmation, not medical verification. The YEOUTH strength and mask ingredients remain unconfirmed.

The package versions are pinned but dependency installation/build could not be verified in the authoring environment; generate and commit `pnpm-lock.yaml` after a successful install. Not yet deployed.
