const formatters = {
  long: new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }),
  short: new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }),
}

/**
 * A thought's `YYYY-MM-DD` date for display, e.g. `March 14, 2026` (long) or
 * `Mar 14, 2026` (short). Read as UTC so the day never shifts by time zone.
 */
export function formatThoughtDate(
  date: string,
  month: keyof typeof formatters,
): string {
  return formatters[month].format(new Date(`${date}T00:00:00Z`))
}
