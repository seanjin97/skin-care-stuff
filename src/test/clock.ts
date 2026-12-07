import { vi } from 'vitest';

/** Freeze only Date so user-event's own timers keep running. */
export function setNow(localDateTime: string) {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(localDateTime));
}
