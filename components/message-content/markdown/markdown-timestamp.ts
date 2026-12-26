const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const MONTH = 30.436875 * DAY;

const FORMATS: Readonly<Record<string, Intl.DateTimeFormatOptions>> = {
  t: { timeStyle: 'short' },
  T: { timeStyle: 'medium' },
  d: { dateStyle: 'short' },
  D: { dateStyle: 'long' },
  f: { dateStyle: 'long', timeStyle: 'short' },
  F: { dateStyle: 'full', timeStyle: 'short' },
  s: { dateStyle: 'short', timeStyle: 'short' },
  S: { dateStyle: 'short', timeStyle: 'medium' },
};

const write = (date: Date, format: string, timeZone?: string) => new Intl.DateTimeFormat('en-US', { ...FORMATS[format], timeZone }).format(date).replaceAll('\u202f', ' ');

export function tickInterval(target: number): number {
  const seconds = Math.abs(target - Date.now()) / 1000;
  if (seconds < 2 * MINUTE) return 1000;
  if (seconds < 5 * MINUTE) return 60_000;
  if (seconds < 45 * MINUTE) return 120_000;
  if (seconds < 21 * HOUR) return 300_000;
  return 7_200_000;
}

/** Discord counts up to 60 seconds, 60 minutes, 22 hours, 26 days and 11 months before the next word. */
export function relative(target: number): string {
  const seconds = (target - Date.now()) / 1000;
  const words = duration(Math.abs(seconds));
  return seconds > 0 ? `in ${words}` : `${words} ago`;
}

function duration(seconds: number): string {
  const [minutes, hours, days, months] = [Math.round(seconds / MINUTE), Math.round(seconds / HOUR), Math.round(seconds / DAY), Math.round(seconds / MONTH)];
  if (Math.round(seconds) < 60) return `${Math.round(seconds)} seconds`;
  if (minutes <= 1) return 'a minute';
  if (minutes < 60) return `${minutes} minutes`;
  if (hours <= 1) return 'an hour';
  if (hours < 22) return `${hours} hours`;
  if (days <= 1) return 'a day';
  if (days < 26) return `${days} days`;
  if (months <= 1) return 'a month';
  if (months < 11) return `${months} months`;
  const years = Math.round(seconds / MONTH / 12);
  return years <= 1 ? 'a year' : `${years} years`;
}

export function isTimestamp(seconds: number): boolean {
  return !Number.isNaN(new Date(seconds * 1000).getTime());
}

export function formatTimestamp(seconds: number, format = 'f', timeZone?: string): { readonly time: string; readonly date: string; readonly relativeTo?: number } | null {
  const date = new Date(seconds * 1000);
  if (!isTimestamp(seconds)) return null;
  const full = write(date, 'F', timeZone);
  if (format === 'R') return { time: relative(date.getTime()), date: full, relativeTo: date.getTime() };
  return { time: write(date, format, timeZone), date: full };
}
