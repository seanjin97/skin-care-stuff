/** Day of the week with Monday as 0 and Sunday as 6. */
export function weekdayIndex(date: Date) {
  return (date.getDay() + 6) % 7;
}

export function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(date.getDate() + days);
  return result;
}

/** Monday of the week containing `today`, shifted by whole weeks. */
export function weekStart(today: Date, weekOffset = 0) {
  return addDays(today, weekOffset * 7 - weekdayIndex(today));
}
