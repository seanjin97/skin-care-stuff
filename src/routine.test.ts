import { describe, expect, it } from 'vitest';
import { phases, type Night } from './routine';

// Treatment rules from CLAUDE.md and docs/strategy.md, checked against the
// schedule data so routine edits cannot silently break them.
const byTitle = (title: string) => {
  const phase = phases.find((p) => p.title === title);
  if (!phase) throw new Error(`Missing phase: ${title}`);
  return phase;
};
const neighbours = (nights: Night[], i: number) => [
  nights[(i + 6) % 7],
  nights[(i + 1) % 7],
];

describe.each(phases)('$title', ({ nights }) => {
  it('schedules all seven nights', () => {
    expect(nights).toHaveLength(7);
  });

  it('never schedules retinol on consecutive nights, including Sunday into Monday', () => {
    nights.forEach((night, i) => {
      if (night === 'Retinol')
        expect(neighbours(nights, i)).not.toContain('Retinol');
    });
  });

  it('keeps BHA at least a night away from retinol', () => {
    nights.forEach((night, i) => {
      if (night === 'BHA')
        expect(neighbours(nights, i)).not.toContain('Retinol');
    });
  });
});

describe('phase order', () => {
  it('holds retinol until the retinol concentration is confirmed', () => {
    expect(byTitle('Current routine').nights).not.toContain('Retinol');
  });

  it('introduces BHA only in the optional pore-care phase', () => {
    const poreCare = phases.indexOf(byTitle('Optional pore care'));
    phases.slice(0, poreCare).forEach((phase) => {
      expect(phase.nights).not.toContain('BHA');
    });
  });
});
