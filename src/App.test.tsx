import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { morning, phases } from './routine';
import { setNow } from './test/clock';

// Wednesday 9 December 2026; its week starts Monday 7 December.
const WEDNESDAY_MORNING = '2026-12-09T10:00:00';
const WEDNESDAY_EVENING = '2026-12-09T18:00:00';

const pressed = (name: RegExp) =>
  screen.getByRole('button', { name, pressed: true });
const button = (name: RegExp) => screen.getByRole('button', { name });
const tile = (dayAndDate: string) =>
  button(new RegExp(`^${dayAndDate}(?!\\d)`));
const steps = () =>
  within(screen.getByRole('list'))
    .getAllByRole('listitem')
    .map((item) => item.textContent?.replace(/^\d+\./, ''));
const weekOf = (year: number, month: number, day: number) =>
  `Week of ${new Date(year, month, day).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })}`;

describe('App', () => {
  it('opens on the tolerance phase, today, and the morning routine before 17:00', () => {
    setNow(WEDNESDAY_MORNING);
    render(<App />);

    expect(pressed(/Establish tolerance/)).toBeDefined();
    expect(pressed(/^Wed · 9(?!\d)/)).toBeDefined();
    expect(pressed(/Morning/)).toBeDefined();
    expect(
      screen.getByText(weekOf(2026, 11, 7), { exact: false }),
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: 'Daily protection' }),
    ).toBeDefined();
  });

  it("opens on tonight's routine from 17:00", () => {
    setNow(WEDNESDAY_EVENING);
    render(<App />);

    expect(pressed(/Evening/)).toBeDefined();
    expect(
      screen.getByRole('heading', { name: 'Recovery night' }),
    ).toBeDefined();
  });

  it("selecting a day shows that night's evening steps", async () => {
    setNow(WEDNESDAY_MORNING);
    render(<App />);

    await userEvent.click(tile('Sun · 13'));

    expect(pressed(/^Sun · 13(?!\d)/)).toBeDefined();
    expect(pressed(/Evening/)).toBeDefined();
    expect(
      screen.getByRole('heading', { name: "Sunday's routine" }),
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { name: 'Retinol night' }),
    ).toBeDefined();
    expect(steps()).toEqual([
      expect.stringMatching(/^Cleanser/),
      expect.stringMatching(/^Moisturizer.*buffering/),
      expect.stringMatching(/^COSRX The Retinol 0\.1 Cream/),
      expect.stringMatching(/^Moisturizer.*second/),
    ]);
  });

  it('keeps tolerance guidance visible when changing phases', async () => {
    setNow(WEDNESDAY_MORNING);
    render(<App />);

    const guidance = () => {
      expect(
        screen.getByRole('heading', {
          name: 'Understanding your skin’s tolerance',
        }),
      ).toBeDefined();
      expect(screen.getByText(/Healthy tolerance — Continue/)).toBeDefined();
      expect(screen.getByText(/Mild irritation — Hold/)).toBeDefined();
      expect(screen.getByText(/Poor tolerance — Recover/)).toBeDefined();
      expect(
        screen.getByText(/Severe reaction — Stop and seek care/),
      ).toBeDefined();
    };

    guidance();
    await userEvent.click(button(/Build tolerance/));
    guidance();
  });

  it('labels optional steps', async () => {
    setNow(WEDNESDAY_MORNING);
    render(<App />);

    await userEvent.click(tile('Mon · 7'));

    expect(screen.getByText('Overnight mask (optional)')).toBeDefined();
  });

  it('changing phase relabels the weekly schedule', async () => {
    setNow(WEDNESDAY_MORNING);
    render(<App />);
    expect(tile('Mon · 7').textContent).toContain('Recovery');

    await userEvent.click(button(/Build tolerance/));

    expect(pressed(/Build tolerance/)).toBeDefined();
    expect(button(/Establish tolerance/).getAttribute('aria-pressed')).toBe(
      'false',
    );
    expect(tile('Mon · 7').textContent).toContain('Recovery');
    expect(tile('Tue · 8').textContent).toContain('Retinol');
    expect(tile('Fri · 11').textContent).toContain('Retinol');
  });

  it('keeps the same morning routine in every phase', async () => {
    setNow(WEDNESDAY_EVENING);
    render(<App />);

    for (const phase of phases) {
      await userEvent.click(button(new RegExp(phase.title)));
      await userEvent.click(button(/Morning/));
      expect(steps()).toEqual(
        morning.map(
          (step) =>
            `${step.name}${step.optional ? ' (optional)' : ''}${step.detail}`,
        ),
      );
    }
  });

  it('moves between weeks and returns to today', async () => {
    setNow(WEDNESDAY_MORNING);
    render(<App />);

    await userEvent.click(button(/Next week/));
    expect(
      screen.getByText(weekOf(2026, 11, 14), { exact: false }),
    ).toBeDefined();
    expect(pressed(/^Wed · 16(?!\d)/)).toBeDefined();

    await userEvent.click(button(/Previous week/));
    await userEvent.click(button(/Previous week/));
    expect(
      screen.getByText(weekOf(2026, 10, 30), { exact: false }),
    ).toBeDefined();

    await userEvent.click(tile('Sat · 5'));
    await userEvent.click(button(/^Today$/));
    expect(
      screen.getByText(weekOf(2026, 11, 7), { exact: false }),
    ).toBeDefined();
    expect(pressed(/^Wed · 9(?!\d)/)).toBeDefined();
  });
});
