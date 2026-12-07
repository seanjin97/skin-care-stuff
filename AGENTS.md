# Agent instructions

- Maintain an evidence-informed glass-skin routine and its static reference site.
- Prioritize barrier health, UV protection, consistency and minimum effective intensity.
- Retinol first; BHA optional later. Introduce one variable at a time.
- Progress by tolerance, not elapsed time alone. Irritation is not evidence of efficacy.
- Separate evidence, preferences and assumptions; never invent product concentrations.
- Public repository: avoid identifiable health history, photos and private logs.
- No acknowledgement gates, completion checklists or progress tracking unless requested.

## Read before changing the routine

- [Profile](docs/profile.md): goals and constraints.
- [Strategy](docs/strategy.md): priorities and rationale.
- [Ingredients](docs/ingredients.md): mechanisms and limitations.
- [Products](docs/products.md): inventory and uncertainties.
- [Routine](docs/routine.md): application protocols.
- [Progression](docs/progression.md): schedules and advancement criteria.
- [Safety](docs/safety.md): irritation and recovery.
- [References](docs/references.md): evidence and verification.

## Design

- Read [design guide](docs/design/README.md) before changing UI; follow its tokens, components, layout and accessibility requirements.

## Implementation

- Keep docs and `src/routine.ts` aligned; discuss substantive treatment changes before implementing.
- Preserve React, TypeScript, Tailwind CSS, Vite, Node 26 and pnpm 12.
- Static GitHub Pages site; no backend. Mobile-first, high-contrast UI.
- Keep the selected phase in React state for the current page. Avoid collecting health data.
- Run `pnpm typecheck`, `pnpm test` and `pnpm build` for code changes; report unverified checks.
- Tests cover behaviour (Testing Library, queried by role) and treatment rules in `src/routine.test.ts`; skip snapshot, styling and mock-heavy tests.
- Use concise bullets and cross-references; this is the canonical agent guide. CLAUDE.md is a symlink.
