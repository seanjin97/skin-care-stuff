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

- Define palette and eyebrow tracking tokens in the CSS-first `@theme` in `src/styles.css`. Use the generated utilities in the UI.
- Reuse the class groups in `src/ui/classes.ts` for panels, headings, supporting text and controls. Selectable controls use `aria-pressed` for both appearance and accessibility.
- Components live in `src/components/`, one per page section; `src/App.tsx` holds page state and layout. Extract further only when repetition warrants it; no extra UI library or Storybook for now.
- Update this guide when the design changes.
