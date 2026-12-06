# Design system

- Calm, minimal, dark-first and information-first.
- Mobile-first; make today's routine easy to find.
- High contrast and consistent treatment semantics.
- Progressive disclosure for supporting product information.
- No acknowledgement gates, tracking or unnecessary interactions.
- Preserve the existing visual identity unless a redesign is requested.

## Guide

- [Tokens](tokens.md): palette, typography, spacing and geometry.
- [Components](components.md): reusable patterns and states.
- [Layout](layout.md): responsive structure.
- [Accessibility](accessibility.md): acceptance criteria.

## Implementation

- Current values are grounded in src/styles.css and src/App.tsx.
- Prefer semantic Tailwind 4 CSS-first theme tokens for future changes; migrate existing literals in a separate refactor without visual changes.
- Extract shared components when repetition warrants it; no extra UI library or Storybook for now.
- Update this guide when the design changes.
