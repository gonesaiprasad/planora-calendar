import type { KeyboardEvent } from "react";
import type { CalendarEvent } from "../types";

import {
  WEEKDAYS,
  formatDate,
  getCalendarDays,
  getEventsForDate,
  isSameDay,
} from "../utils/calendarUtils";

interface CalendarGridProps {
  currentDate: Date;
  selectedDate: Date;
  events: CalendarEvent[];
  onSelectDate: (date: Date) => void;
}

export default function CalendarGrid({
  currentDate,
  selectedDate,
  events,
  onSelectDate,
}: CalendarGridProps) {
  const days = getCalendarDays(currentDate);
  const today = new Date();

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    date: Date
  ) {
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };

    const offset = offsets[event.key];

    if (offset === undefined) return;

    event.preventDefault();

    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + offset);

    onSelectDate(nextDate);

    requestAnimationFrame(() => {
      document
        .getElementById(`day-${formatDate(nextDate)}`)
        ?.focus();
    });
  }

  return (
    <div className="calendar-grid">
      {WEEKDAYS.map((day) => (
        <div className="weekday" key={day}>
          {day}
        </div>
      ))}

      {days.map((date) => {
        const dayEvents = getEventsForDate(events, date);

        const isCurrentMonth =
          date.getMonth() === currentDate.getMonth();

        const isToday = isSameDay(date, today);

        const isSelected = isSameDay(
          date,
          selectedDate
        );

        return (
          <button
            key={formatDate(date)}
            id={`day-${formatDate(date)}`}
            className={[
              "calendar-day",
              !isCurrentMonth ? "outside-month" : "",
              isToday ? "current-day" : "",
              isSelected ? "selected-day" : "",
            ].join(" ")}
            onClick={() => onSelectDate(date)}
            onKeyDown={(event) =>
              handleKeyDown(event, date)
            }
            aria-pressed={isSelected}
            aria-current={isToday ? "date" : undefined}
            aria-label={`${date.toDateString()}, ${
              dayEvents.length
            } events`}
            tabIndex={isSelected ? 0 : -1}
          >
            <span className="day-number">
              {date.getDate()}
            </span>

            <span className="day-events">
              {dayEvents.slice(0, 2).map((event) => (
                <span
                  key={event.id}
                  className={`event-chip ${event.category}`}
                  title={event.title}
                >
                  <span className="event-dot" />
                  <span className="event-title">
                    {event.title}
                  </span>
                </span>
              ))}

              {dayEvents.length > 2 && (
                <span className="more-events">
                  +{dayEvents.length - 2} more
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}