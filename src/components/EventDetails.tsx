import {
  CalendarCheck,
  Clock,
  MapPin,
} from "lucide-react";

import type { CalendarEvent } from "../types";

interface EventDetailsProps {
  selectedDate: Date;
  events: CalendarEvent[];
}

export default function EventDetails({
  selectedDate,
  events,
}: EventDetailsProps) {
  return (
    <aside
      className="event-details"
      aria-label="Selected day schedule"
    >
      <div className="details-heading">
        <CalendarCheck size={22} aria-hidden="true" />
        <h3>Daily Schedule</h3>
      </div>

      <p className="selected-date">
        {selectedDate.toLocaleDateString("en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      <p className="schedule-count" aria-live="polite">
        {events.length} scheduled{" "}
        {events.length === 1 ? "event" : "events"}
      </p>

      {events.length === 0 ? (
        <div className="empty-schedule">
          <CalendarCheck size={40} aria-hidden="true" />
          <h4>No events scheduled</h4>
          <p>There are no events for this day.</p>
        </div>
      ) : (
        <div className="schedule-list">
          {events.map((event) => (
            <article
              key={event.id}
              className={`schedule-card ${event.category}`}
            >
              <span className="category-label">
                {event.category}
              </span>

              <h4>{event.title}</h4>

              <div className="event-meta">
                <Clock size={15} aria-hidden="true" />
                <span>{event.time}</span>
              </div>

              {event.location && (
                <div className="event-meta">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{event.location}</span>
                </div>
              )}

              <p>{event.description}</p>
            </article>
          ))}
        </div>
      )}
    </aside>
  );
}