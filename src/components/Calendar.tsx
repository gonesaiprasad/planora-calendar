import { useState } from "react";

import {
  AlertCircle,
  CalendarX,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import type { CalendarProps } from "../types";

import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import EventDetails from "./EventDetails";

import {
  changeMonth,
  getValidEvents,
  getEventsForDate,
  formatDate,
} from "../utils/calendarUtils";

export default function Calendar({
  events,
  loading = false,
  error = null,
  initialDate,
  onRetry,
}: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState(() => {
    if (
      initialDate instanceof Date &&
      !Number.isNaN(initialDate.getTime())
    ) {
      return new Date(initialDate);
    }

    return new Date();
  });

  const [currentDate, setCurrentDate] = useState(
    () =>
      new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        1
      )
  );

  const validEvents = getValidEvents(events);

  const monthKey = formatDate(currentDate).slice(0, 7);

  const monthlyEvents = validEvents.filter((event) =>
    event.date.startsWith(monthKey)
  );

  const dailyEvents = getEventsForDate(
    validEvents,
    selectedDate
  );

  const hasInvalidEvents =
    !Array.isArray(events) ||
    validEvents.length !== events.length;

  function navigateMonth(amount: number) {
    const nextMonth = changeMonth(currentDate, amount);

    setCurrentDate(nextMonth);
    setSelectedDate(nextMonth);
  }

  function goToToday() {
    const today = new Date();

    setCurrentDate(
      new Date(today.getFullYear(), today.getMonth(), 1)
    );

    setSelectedDate(today);
  }

  function selectDate(date: Date) {
    setSelectedDate(date);

    setCurrentDate(
      new Date(date.getFullYear(), date.getMonth(), 1)
    );
  }

  return (
    <section
      className="calendar-component"
      aria-label="Monthly calendar"
      aria-busy={loading}
    >
      <CalendarHeader
        currentDate={currentDate}
        onPrevious={() => navigateMonth(-1)}
        onNext={() => navigateMonth(1)}
        onToday={goToToday}
      />

      {loading ? (
        <div className="calendar-state" role="status">
          <LoaderCircle
            size={42}
            className="loading-spinner"
            aria-hidden="true"
          />
          <h3>Loading your calendar</h3>
          <p>Please wait while events are being loaded.</p>
        </div>
      ) : error ? (
        <div className="calendar-state" role="alert">
          <AlertCircle size={42} aria-hidden="true" />
          <h3>Unable to load events</h3>
          <p>{error}</p>

          {onRetry && (
            <button
              className="primary-button"
              onClick={onRetry}
            >
              <RefreshCw size={16} />
              Try again
            </button>
          )}
        </div>
      ) : (
        <>
          {hasInvalidEvents && (
            <div className="validation-warning" role="status">
              <AlertCircle size={18} />
              Some invalid or duplicate events were ignored.
            </div>
          )}

          <div className="calendar-summary">
            <span>
              {monthlyEvents.length} events this month
            </span>

            <div className="category-legend">
              {[
                "meeting",
                "task",
                "deadline",
                "personal",
              ].map((category) => (
                <span key={category}>
                  <span
                    className={`legend-dot ${category}`}
                  />
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="calendar-content">
            <div className="calendar-main">
              <CalendarGrid
                currentDate={currentDate}
                selectedDate={selectedDate}
                events={validEvents}
                onSelectDate={selectDate}
              />

              {monthlyEvents.length === 0 && (
                <div
                  className="empty-month"
                  role="status"
                >
                  <CalendarX size={20} />
                  No events scheduled for this month.
                </div>
              )}
            </div>

            <EventDetails
              selectedDate={selectedDate}
              events={dailyEvents}
            />
          </div>
        </>
      )}
    </section>
  );
}