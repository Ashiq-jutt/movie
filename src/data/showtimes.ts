export type DateOption = {
  id: string;
  weekday: string;
  day: string;
  /** Full label used on the ticket and the booking summary. */
  full: string;
};

export type TimeOption = { id: string; label: string };

/** The five-day strip from the mockup: Thu 21 … Mon 25 April. */
export const DATES: DateOption[] = [
  { id: 'thu-21', weekday: 'Thu', day: '21', full: 'April 21' },
  { id: 'fri-22', weekday: 'Fri', day: '22', full: 'April 22' },
  { id: 'sat-23', weekday: 'Sat', day: '23', full: 'April 23' },
  { id: 'sun-24', weekday: 'Sun', day: '24', full: 'April 24' },
  { id: 'mon-25', weekday: 'Mon', day: '25', full: 'April 25' },
];

export const TIMES: TimeOption[] = [
  { id: 't16', label: '16:00' },
  { id: 't17', label: '17:00' },
  { id: 't18', label: '18:00' },
  { id: 't19', label: '19:00' },
  { id: 't20', label: '20:00' },
];

/** The mockup opens with Sat 23 highlighted and no time chosen yet. */
export const DEFAULT_DATE_ID = 'sat-23';

const AM_PM = (label: string) => {
  const hour = Number(label.slice(0, 2));
  const suffix = hour >= 12 ? 'p.m.' : 'a.m.';
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve} ${suffix}`;
};

export const timeToClock = AM_PM;
