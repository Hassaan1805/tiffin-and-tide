/*
 * Reservation date and slot rules. Pure functions that take the config as
 * arguments, so the form (browser) and the API route (server) apply exactly
 * the same rules.
 */
import { getZonedNow, rangesForDate, shiftDate, toMinutes } from "@/lib/hours";
import type { HoursConfig, ReservationConfig, TimeString, Weekday } from "@/types/site";

const MINUTES_PER_DAY = 1440;
/** A table must be bookable for at least this long before closing. */
const MIN_STAY_MINUTES = 60;

export interface BookableDate {
  iso: string;
  weekday: Weekday;
  label: string;
}

/** "2026-12-16" → "Wed 16 Dec" */
export function formatDateLabel(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

function slotFitsHours(hours: HoursConfig, weekday: Weekday, iso: string, slot: TimeString): boolean {
  const start = toMinutes(slot);
  return rangesForDate(hours, weekday, iso).some((range) => {
    const open = toMinutes(range.open);
    let close = toMinutes(range.close);
    if (close <= open) close += MINUTES_PER_DAY;
    return start >= open && start + MIN_STAY_MINUTES <= close;
  });
}

/** Slots for a date: inside opening hours, and far enough ahead if the date is today. */
export function getSlotsForDate(
  res: ReservationConfig,
  hours: HoursConfig,
  iso: string,
  now: Date = new Date(),
): TimeString[] {
  const zoned = getZonedNow(now, hours.timezone);
  const today = shiftDate(zoned, 0);
  const [y, m, d] = iso.split("-").map(Number);
  const weekdayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const weekday = (["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const)[weekdayIndex];

  return res.timeSlots.filter((slot) => {
    if (!slotFitsHours(hours, weekday, iso, slot)) return false;
    if (iso === today.iso) return toMinutes(slot) >= zoned.minutes + res.sameDayLeadMinutes;
    return true;
  });
}

/** Dates people can book: within advanceDays, not closed, with at least one free slot. */
export function getBookableDates(
  res: ReservationConfig,
  hours: HoursConfig,
  now: Date = new Date(),
): BookableDate[] {
  const zoned = getZonedNow(now, hours.timezone);
  const dates: BookableDate[] = [];
  for (let offset = 0; offset <= res.advanceDays; offset++) {
    const { iso, weekday } = shiftDate(zoned, offset);
    if (res.closedWeekdays.includes(weekday)) continue;
    if (res.closedDates.some((d) => d === iso)) continue;
    if (getSlotsForDate(res, hours, iso, now).length === 0) continue;
    const prefix = offset === 0 ? "Today · " : offset === 1 ? "Tomorrow · " : "";
    dates.push({ iso, weekday, label: `${prefix}${formatDateLabel(iso)}` });
  }
  return dates;
}

export function isBookable(
  res: ReservationConfig,
  hours: HoursConfig,
  iso: string,
  time: string,
  now: Date = new Date(),
): boolean {
  const date = getBookableDates(res, hours, now).find((d) => d.iso === iso);
  if (!date) return false;
  return getSlotsForDate(res, hours, iso, now).some((slot) => slot === time);
}
