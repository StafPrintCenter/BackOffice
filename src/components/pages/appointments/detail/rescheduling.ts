import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { APIAppointmentCalendar } from "@/data/appointments";

const RESCHEDULE_NOTICE_MS = 48 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;
const MAX_RESCHEDULE_DAYS = 60;

export function getMinimumReplacementAt() {
  return new Date(Math.ceil((Date.now() + RESCHEDULE_NOTICE_MS) / MINUTE_MS) * MINUTE_MS);
}

export function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getMaximumReplacementDate() {
  return toDateInputValue(new Date(Date.now() + MAX_RESCHEDULE_DAYS * 24 * 60 * 60 * 1000));
}

export function getAvailableReplacementDates(
  calendar: APIAppointmentCalendar | null | undefined,
  minimumAt: Date,
) {
  return calendar?.days
    .filter((day) => {
      const weekday = new Date(`${day.date}T00:00:00`).getDay();
      return day.bookable && weekday !== 0 && day.slots.some(
        (slot) => slot.available && new Date(`${day.date}T${slot.time}:00`).getTime() >= minimumAt.getTime(),
      );
    })
    .map((day) => ({
      value: day.date,
      label: format(new Date(`${day.date}T00:00:00`), "EEEE d MMMM yyyy", { locale: fr }),
    })) ?? [];
}

export function getAvailableReplacementTimes(
  calendar: APIAppointmentCalendar | null | undefined,
  date: string,
  minimumAt: Date,
) {
  return calendar?.days
    .find((day) => day.date === date)
    ?.slots
    .filter((slot) => slot.available && new Date(`${date}T${slot.time}:00`).getTime() >= minimumAt.getTime())
    .map((slot) => slot.time) ?? [];
}
