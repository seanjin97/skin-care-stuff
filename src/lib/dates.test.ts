import { describe, expect, it } from 'vitest';
import { weekStart } from './dates';

const ymd = (d: Date) => [d.getFullYear(), d.getMonth() + 1, d.getDate()];

describe('weekStart', () => {
  it('returns the same day on a Monday', () => {
    expect(ymd(weekStart(new Date(2026, 11, 7)))).toEqual([2026, 12, 7]);
  });

  it('treats Sunday as the end of the week, not the start', () => {
    expect(ymd(weekStart(new Date(2026, 11, 13)))).toEqual([2026, 12, 7]);
  });

  it('crosses month and year boundaries', () => {
    expect(ymd(weekStart(new Date(2027, 0, 1)))).toEqual([2026, 12, 28]);
    expect(ymd(weekStart(new Date(2026, 11, 2)))).toEqual([2026, 11, 30]);
  });

  it('shifts by whole weeks in either direction', () => {
    const wednesday = new Date(2026, 11, 9);
    expect(ymd(weekStart(wednesday, 1))).toEqual([2026, 12, 14]);
    expect(ymd(weekStart(wednesday, -2))).toEqual([2026, 11, 23]);
  });
});
