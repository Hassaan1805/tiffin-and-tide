/**
 * Opening-hours helpers. All calculations run in the cafe's timezone
 * (config hours.timezone), whatever the visitor's device is set to.
 * Call getOpenStatus on the client (e.g. in useEffect) so the server's
 * clock never causes a hydration mismatch.
 */
import type { HoursConfig, TimeRange, TimeString, Weekday } from "@/types/site";

export const WEEKDAYS: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const WEEKDAY_LABELS: Record<Weekday, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

/** JS getUTCDay() index (0 = Sunday) → Weekday key. */
const JS_DAY_TO_WEEKDAY: Weekday[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const MINUTES_PER_DAY = 1440;
const CLOSING_SOON_MINUTES = 30;

export function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** "08:00" → "8 am", "23:30" → "11:30 pm", "00:30" → "12:30 am", "12:00" → "12 pm". */
export function formatTime(time: string): string {
  const total = toMinutes(time) % MINUTES_PER_DAY;
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const suffix = h24 < 12 ? "am" : "pm";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "8 am – 11 pm", or "Closed" for an empty list. Split shifts are joined with ", ". */
export function formatRanges(ranges: TimeRange[]): string {
  if (ranges.length === 0) return "Closed";
  return ranges.map((r) => `${formatTime(r.open)} – ${formatTime(r.close)}`).join(", ");
}

/** Rows for an hours table, Monday first. */
export function getWeekSchedule(hours: HoursConfig): { day: Weekday; label: string; hours: string }[] {
  return WEEKDAYS.map((day) => ({
    day,
    label: WEEKDAY_LABELS[day],
    hours: formatRanges(hours.weekly[day]),
  }));
}

/* ------------------------------------------------------------------ */
/* Timezone-aware "now"                                                */
/* ------------------------------------------------------------------ */

export interface ZonedNow {
  year: number;
  month: number; // 1-12
  day: number;
  minutes: number; // minutes since local midnight
}

export function getZonedNow(now: Date, timeZone: string): ZonedNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    minutes: get("hour") * 60 + get("minute"),
  };
}

/** The calendar date `offset` days from the zoned date, as weekday plus ISO string. */
export function shiftDate(base: ZonedNow, offset: number): { weekday: Weekday; iso: string } {
  const d = new Date(Date.UTC(base.year, base.month - 1, base.day + offset));
  const iso = d.toISOString().slice(0, 10);
  return { weekday: JS_DAY_TO_WEEKDAY[d.getUTCDay()], iso };
}

/** Today's date in the cafe's timezone, "YYYY-MM-DD". */
export function getTodayIso(hours: HoursConfig, now: Date = new Date()): string {
  return shiftDate(getZonedNow(now, hours.timezone), 0).iso;
}

/** The ranges that apply on a given date (special days override the weekly schedule). */
export function rangesForDate(hours: HoursConfig, weekday: Weekday, iso: string): TimeRange[] {
  const special = hours.special?.find((s) => s.date === iso);
  return special ? special.ranges : hours.weekly[weekday];
}

/** Today's opening hours as text, e.g. "8 am – 11 pm". */
export function getTodayHoursLabel(hours: HoursConfig, now: Date = new Date()): string {
  const zoned = getZonedNow(now, hours.timezone);
  const { weekday, iso } = shiftDate(zoned, 0);
  return formatRanges(rangesForDate(hours, weekday, iso));
}

/* ------------------------------------------------------------------ */
/* Open / closed status                                                */
/* ------------------------------------------------------------------ */

export type OpenStatus =
  | { state: "open"; closesAt: string; label: string }
  | { state: "closing-soon"; closesAt: string; label: string }
  | { state: "closed"; opensAt: string | null; label: string };

interface Interval {
  start: number; // minutes relative to today's local midnight
  end: number;
  dayOffset: number;
  weekday: Weekday;
  open: TimeString;
  close: TimeString;
}

/**
 * Builds open intervals from yesterday (to catch past-midnight closes) to a
 * week ahead, all relative to today's midnight in the cafe's timezone.
 */
function buildIntervals(hours: HoursConfig, zoned: ZonedNow): Interval[] {
  const intervals: Interval[] = [];
  for (let offset = -1; offset <= 7; offset++) {
    const { weekday, iso } = shiftDate(zoned, offset);
    for (const range of rangesForDate(hours, weekday, iso)) {
      const open = toMinutes(range.open);
      let close = toMinutes(range.close);
      if (close <= open) close += MINUTES_PER_DAY; // runs past midnight
      const base = offset * MINUTES_PER_DAY;
      intervals.push({
        start: base + open,
        end: base + close,
        dayOffset: offset,
        weekday,
        open: range.open,
        close: range.close,
      });
    }
  }
  return intervals.sort((a, b) => a.start - b.start);
}

function describeOpening(interval: Interval): string {
  const time = formatTime(interval.open);
  if (interval.dayOffset === 0) return time;
  if (interval.dayOffset === 1) return `${time} tomorrow`;
  return `${WEEKDAY_LABELS[interval.weekday].slice(0, 3)} ${time}`;
}

/**
 * Returns "Open · closes 11 pm", "Closing soon · 11 pm" or "Closed · opens 8 am tomorrow".
 */
export function getOpenStatus(hours: HoursConfig, now: Date = new Date()): OpenStatus {
  const zoned = getZonedNow(now, hours.timezone);
  const nowMin = zoned.minutes;
  const intervals = buildIntervals(hours, zoned);

  const current = intervals.find((i) => nowMin >= i.start && nowMin < i.end);
  if (current) {
    const closesAt = formatTime(current.close);
    if (current.end - nowMin <= CLOSING_SOON_MINUTES) {
      return { state: "closing-soon", closesAt, label: `Closing soon · ${closesAt}` };
    }
    return { state: "open", closesAt, label: `Open · closes ${closesAt}` };
  }

  const next = intervals.find((i) => i.start > nowMin);
  if (!next) return { state: "closed", opensAt: null, label: "Closed" };
  const opensAt = describeOpening(next);
  return { state: "closed", opensAt, label: `Closed · opens ${opensAt}` };
}

/** Whether a "HH:mm" time today is already past, in the cafe's timezone. */
export function isPastTimeToday(hours: HoursConfig, time: TimeString, now: Date = new Date()): boolean {
  return getZonedNow(now, hours.timezone).minutes >= toMinutes(time);
}
