import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

import { getMonthLabel } from "../utils/calendarUtils";

interface CalendarHeaderProps {
  currentDate: Date;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function CalendarHeader({
  currentDate,
  onPrevious,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  return (
    <header className="calendar-header">
      <div className="month-heading">
        <CalendarDays size={24} aria-hidden="true" />

        <h2 aria-live="polite">
          {getMonthLabel(currentDate)}
        </h2>
      </div>

      <div className="calendar-navigation">
        <button
          className="nav-button"
          onClick={onPrevious}
          aria-label="Previous month"
          title="Previous month"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          className="today-button"
          onClick={onToday}
        >
          Today
        </button>

        <button
          className="nav-button"
          onClick={onNext}
          aria-label="Next month"
          title="Next month"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </header>
  );
}