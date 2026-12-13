import { describe, expect, it } from 'vitest';
import { morning, nights, phases, products, type Night } from './routine';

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

  it('includes a recovery day between retinol applications', () => {
    const retinolDays = nights.flatMap((night, i) =>
      night === 'Retinol' ? [i] : [],
    );
    retinolDays.forEach((day, i) => {
      const next = retinolDays[(i + 1) % retinolDays.length];
      const gap = (next - day + 7) % 7 || 7;
      const between = Array.from(
        { length: gap - 1 },
        (_, offset) => nights[(day + offset + 1) % 7],
      );
      expect(between).toContain('Recovery');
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
  it('keeps the baseline phase retinol-free', () => {
    expect(byTitle('Current routine').nights).not.toContain('Retinol');
  });

  it('introduces retinol once weekly, then twice weekly', () => {
    expect(
      byTitle('Establish tolerance').nights.filter((n) => n === 'Retinol'),
    ).toHaveLength(1);
    expect(
      byTitle('Build tolerance').nights.filter((n) => n === 'Retinol'),
    ).toHaveLength(2);
  });

  it('keeps recovery between retinol nights when advancing phases', () => {
    phases.slice(1).forEach((phase, i) => {
      const previous = phases[i];
      const last = previous.nights.lastIndexOf('Retinol');
      const first = phase.nights.indexOf('Retinol');
      if (last !== -1 && first !== -1) {
        const between = [
          ...previous.nights.slice(last + 1),
          ...phase.nights.slice(0, first),
        ];
        expect(between).toContain('Recovery');
      }
    });
  });

  it('keeps retinol days unchanged when adding BHA', () => {
    const build = byTitle('Build tolerance').nights;
    const pore = byTitle('Optional pore care').nights;
    expect(pore.map((n) => n === 'Retinol')).toEqual(
      build.map((n) => n === 'Retinol'),
    );
  });

  it('introduces BHA only in the optional pore-care phase', () => {
    const poreCare = phases.indexOf(byTitle('Optional pore care'));
    phases.slice(0, poreCare).forEach((phase) => {
      expect(phase.nights).not.toContain('BHA');
    });
  });
});

describe('selected products', () => {
  const pad = 'Torriden DIVE-IN Multi Pad';
  const retinol = 'COSRX The Retinol 0.1 Cream';

  it('uses optional hydrating pads in the morning and on recovery nights', () => {
    for (const steps of [morning, nights.Recovery]) {
      expect(steps.find((step) => step.name === pad)?.optional).toBe(true);
    }
  });

  it('keeps pads out of treatment evenings', () => {
    for (const night of ['Azelaic', 'Retinol', 'BHA'] as const) {
      expect(nights[night].map((step) => step.name)).not.toContain(pad);
    }
  });

  it('sandwiches the selected retinol between moisturizer layers', () => {
    expect(nights.Retinol.map((step) => step.name)).toEqual([
      'Cleanser',
      'Moisturizer',
      retinol,
      'Moisturizer',
    ]);
  });

  it('lists both selected products in the product library', () => {
    expect(products.map(([name]) => name)).toEqual(
      expect.arrayContaining([pad, retinol]),
    );
  });
});
