# Design tokens

## Colours

| Semantic name     | Hex     | Usage                          |
| ----------------- | ------- | ------------------------------ |
| canvas            | #111815 | Page background                |
| surface           | #202A24 | Cards                          |
| control           | #29372E | Inactive buttons               |
| border            | #43534A | Card borders and dividers      |
| control-border    | #617368 | Control borders                |
| foreground        | #F3F7F4 | Default text                   |
| white             | #FFFFFF | Control and treatment text     |
| muted             | #C4D4CA | Supporting text                |
| supporting        | #E1EEE5 | Phase notes and safety copy    |
| accent            | #A2EFBD | Selection, focus, step numbers |
| accent-foreground | #102218 | Text on accent                 |
| retinol           | #4B356C | Retinol tiles                  |
| bha               | #174D65 | BHA tiles                      |
| azelaic           | #60451E | Azelaic acid tiles             |
| recovery          | #294737 | Recovery tiles                 |

- Pair accent backgrounds with dark accent-foreground text; treatment backgrounds with white text.
- Use explicit foreground/background pairings; never inherit an unknown foreground.
- Proposed implementation: Tailwind 4 @theme variables such as --color-surface; use bg-surface instead of hardcoded hex literals. Existing code has not yet been migrated.

## Typography

- System UI / -apple-system / sans-serif; no external font dependency.
- Page title: 48px mobile, 72px at sm; semibold, tight tracking.
- Section heading: 20px semibold; component heading: 16px semibold.
- Body: 16px default; supporting text 14px; metadata 12px.
- Eyebrow: 12px bold, uppercase, 0.25em tracking.
- Use relaxed line height for explanatory copy.

## Geometry

- Tailwind 4px spacing scale: 4, 8, 12, 16, 24, 32, 48px.
- Card radius 16px; control radius 12px; border 1px.
- Selected ring 2px; focus outline 3px with 4px offset.
- Card padding 16px mobile / 24px at sm.
- Avoid shadows by default; separate surfaces using borders and spacing.
