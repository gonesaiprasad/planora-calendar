import type { CalendarEvent } from "../types";

export const WEEKDAYS = [
  "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat",
];

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getMonthLabel(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function getDaysInMonth(
  year: number,
  month: number
): number {
  return new Date(year, month + 1, 0).getDate();
}

export function changeMonth(
  date: Date,
  amount: number
): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth() + amount,
    1
  );
}

export function getCalendarDays(date: Date): Date[] {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const days: Date[] = [];

  for (let i = 0; i < 42; i++) {
    days.push(new Date(year, month, i - firstDay + 1));
  }

  return days;
}

export function isValidDate(value: string): boolean {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const date = new Date(`${value}T00:00:00`);

  return (
    !Number.isNaN(date.getTime()) &&
    formatDate(date) === value
  );
}

export function isValidEvent(
  event: unknown
): event is CalendarEvent {
  if (!event || typeof event !== "object") {
    return false;
  }

  const item = event as Partial<CalendarEvent>;

  return (
    typeof item.id === "string" &&
    item.id.trim().length > 0 &&
    typeof item.title === "string" &&
    item.title.trim().length > 0 &&
    typeof item.date === "string" &&
    isValidDate(item.date) &&
    typeof item.time === "string" &&
    typeof item.description === "string" &&
    typeof item.category === "string" &&
    ["meeting", "task", "deadline", "personal"].includes(
      item.category
    ) &&
    (item.location === undefined ||
      typeof item.location === "string")
  );
}

export function getValidEvents(
  events: unknown
): CalendarEvent[] {
  if (!Array.isArray(events)) {
    return [];
  }

  const seen = new Set<string>();

  return events.filter((event): event is CalendarEvent => {
    if (!isValidEvent(event) || seen.has(event.id)) {
      return false;
    }

    seen.add(event.id);
    return true;
  });
}

export function getEventsForDate(
  events: CalendarEvent[],
  date: Date
): CalendarEvent[] {
  const dateKey = formatDate(date);

  return events.filter((event) => event.date === dateKey);
}

export function isSameDay(
  first: Date,
  second: Date
): boolean {
  return formatDate(first) === formatDate(second);
}