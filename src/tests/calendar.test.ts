import { describe, it, expect } from "vitest";

import {
  formatDate,
  getMonthLabel,
  getDaysInMonth,
  changeMonth,
  getCalendarDays,
  isValidDate,
  isValidEvent,
  getValidEvents,
  getEventsForDate,
  isSameDay,
} from "../utils/calendarUtils";

import {
  teamEvents,
  studentEvents,
} from "../data/mockEvents";

describe("Calendar date utilities", () => {
  it("formats dates correctly", () => {
    expect(
      formatDate(new Date(2026, 11, 14))
    ).toBe("2026-12-14");
  });

  it("adds leading zeros to dates", () => {
    expect(
      formatDate(new Date(2026, 0, 5))
    ).toBe("2026-01-05");
  });

  it("displays the correct month label", () => {
    expect(
      getMonthLabel(new Date(2026, 11, 1))
    ).toBe("December 2026");
  });

  it("handles months with 31 days", () => {
    expect(getDaysInMonth(2026, 0)).toBe(31);
  });

  it("handles months with 30 days", () => {
    expect(getDaysInMonth(2026, 3)).toBe(30);
  });

  it("handles February in a leap year", () => {
    expect(getDaysInMonth(2028, 1)).toBe(29);
  });

  it("handles February in a normal year", () => {
    expect(getDaysInMonth(2027, 1)).toBe(28);
  });

  it("handles century years correctly", () => {
    expect(getDaysInMonth(2100, 1)).toBe(28);
  });

  it("moves to the next month", () => {
    expect(
      formatDate(changeMonth(new Date(2026, 5, 1), 1))
    ).toBe("2026-07-01");
  });

  it("moves to the previous month", () => {
    expect(
      formatDate(changeMonth(new Date(2026, 5, 1), -1))
    ).toBe("2026-05-01");
  });

  it("handles December to January transition", () => {
    expect(
      formatDate(changeMonth(new Date(2026, 11, 1), 1))
    ).toBe("2027-01-01");
  });

  it("handles January to December transition", () => {
    expect(
      formatDate(changeMonth(new Date(2027, 0, 1), -1))
    ).toBe("2026-12-01");
  });

  it("generates exactly 42 calendar cells", () => {
    expect(
      getCalendarDays(new Date(2026, 11, 1))
    ).toHaveLength(42);
  });

  it("starts the calendar grid on Sunday", () => {
    const days = getCalendarDays(
      new Date(2026, 11, 1)
    );

    expect(days[0].getDay()).toBe(0);
  });

  it("includes every day of the current month", () => {
    const days = getCalendarDays(
      new Date(2026, 11, 1)
    );

    const decemberDays = days.filter(
      (day) => day.getMonth() === 11
    );

    expect(decemberDays).toHaveLength(31);
  });

  it("compares identical calendar dates", () => {
    expect(
      isSameDay(
        new Date(2026, 11, 14, 9),
        new Date(2026, 11, 14, 18)
      )
    ).toBe(true);
  });

  it("distinguishes different calendar dates", () => {
    expect(
      isSameDay(
        new Date(2026, 11, 14),
        new Date(2026, 11, 15)
      )
    ).toBe(false);
  });
});

describe("Date and event validation", () => {
  it("accepts valid dates", () => {
    expect(isValidDate("2026-12-14")).toBe(true);
  });

  it("accepts valid leap day", () => {
    expect(isValidDate("2028-02-29")).toBe(true);
  });

  it("rejects invalid February dates", () => {
    expect(isValidDate("2026-02-30")).toBe(false);
  });

  it("rejects invalid months", () => {
    expect(isValidDate("2026-13-01")).toBe(false);
  });

  it("rejects incorrect date formats", () => {
    expect(isValidDate("14/12/2026")).toBe(false);
  });

  it("rejects empty date values", () => {
    expect(isValidDate("")).toBe(false);
  });

  it("accepts a valid calendar event", () => {
    expect(isValidEvent(teamEvents[0])).toBe(true);
  });

  it("rejects null events", () => {
    expect(isValidEvent(null)).toBe(false);
  });

  it("rejects incomplete events", () => {
    expect(
      isValidEvent({ title: "Incomplete Event" })
    ).toBe(false);
  });

  it("rejects events with invalid categories", () => {
    expect(
      isValidEvent({
        ...teamEvents[0],
        category: "unknown",
      })
    ).toBe(false);
  });

  it("removes invalid events", () => {
    const events = [
      teamEvents[0],
      {
        ...teamEvents[0],
        id: "invalid",
        date: "2026-02-30",
      },
    ];

    expect(getValidEvents(events)).toHaveLength(1);
  });

  it("removes duplicate event IDs", () => {
    expect(
      getValidEvents([
        teamEvents[0],
        teamEvents[0],
      ])
    ).toHaveLength(1);
  });

  it("handles empty event arrays", () => {
    expect(getValidEvents([])).toEqual([]);
  });

  it("handles invalid dataset inputs", () => {
    expect(getValidEvents(null)).toEqual([]);
  });
});

describe("Event rendering data and reusability", () => {
  it("finds multiple events on the same day", () => {
    const events = getEventsForDate(
      teamEvents,
      new Date(2026, 11, 14)
    );

    expect(events).toHaveLength(2);
  });

  it("returns no events for an empty day", () => {
    const events = getEventsForDate(
      teamEvents,
      new Date(2026, 11, 1)
    );

    expect(events).toHaveLength(0);
  });

  it("validates the entire team dataset", () => {
    expect(getValidEvents(teamEvents)).toHaveLength(
      teamEvents.length
    );
  });

  it("validates the entire student dataset", () => {
    expect(getValidEvents(studentEvents)).toHaveLength(
      studentEvents.length
    );
  });

  it("supports the second dataset", () => {
    const events = getEventsForDate(
      studentEvents,
      new Date(2026, 11, 14)
    );

    expect(events).toHaveLength(1);

    expect(events[0].title).toBe(
      "Assignment Submission"
    );
  });

  it("finds events in the following year", () => {
    const events = getEventsForDate(
      teamEvents,
      new Date(2027, 0, 4)
    );

    expect(events).toHaveLength(1);

    expect(events[0].title).toBe("New Sprint");
  });
});