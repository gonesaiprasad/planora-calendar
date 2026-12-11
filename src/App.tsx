import { useState } from "react";

import {
  CalendarDays,
  BriefcaseBusiness,
  GraduationCap,
  Moon,
  Sun,
} from "lucide-react";

import Calendar from "./components/Calendar";

import {
  teamEvents,
  studentEvents,
} from "./data/mockEvents";

import "./App.css";

type Dataset = "team" | "student";

type DemoState =
  | "normal"
  | "loading"
  | "empty"
  | "error"
  | "invalid";

function App() {
  const [dataset, setDataset] =
    useState<Dataset>("team");

  const [demoState, setDemoState] =
    useState<DemoState>("normal");

  const [darkMode, setDarkMode] = useState(false);

  const selectedEvents =
    dataset === "team" ? teamEvents : studentEvents;

  const events =
    demoState === "empty"
      ? []
      : demoState === "invalid"
      ? [
          ...selectedEvents,
          {
            ...selectedEvents[0],
            id: "invalid-event",
            date: "2026-02-30",
          },
        ]
      : selectedEvents;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">
            <CalendarDays size={26} />
          </div>

          <div>
            <h1>Planora</h1>
            <p>Make time for what matters.</p>
          </div>
        </div>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={
            darkMode
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <main className="app-main">
        <section className="welcome-section">
          <span className="eyebrow">
            YOUR PRODUCTIVITY SPACE
          </span>

          <h2>Stay organized, stay ahead.</h2>

          <p>
            Manage your schedule and keep track of
            important events in one place.
          </p>
        </section>

        <section
          className="demo-toolbar"
          aria-label="Calendar demo controls"
        >
          <div className="dataset-controls">
            <button
              className={
                dataset === "team" ? "active" : ""
              }
              onClick={() => setDataset("team")}
              aria-pressed={dataset === "team"}
            >
              <BriefcaseBusiness size={17} />
              Team Schedule
            </button>

            <button
              className={
                dataset === "student" ? "active" : ""
              }
              onClick={() => setDataset("student")}
              aria-pressed={dataset === "student"}
            >
              <GraduationCap size={18} />
              Student Schedule
            </button>
          </div>

          <div className="state-control">
            <label htmlFor="demo-state">
              Demo state
            </label>

            <select
              id="demo-state"
              value={demoState}
              onChange={(event) =>
                setDemoState(
                  event.target.value as DemoState
                )
              }
            >
              <option value="normal">Normal</option>
              <option value="loading">Loading</option>
              <option value="empty">Empty</option>
              <option value="error">Error</option>
              <option value="invalid">Invalid data</option>
            </select>
          </div>
        </section>

        <Calendar
          events={events}
          initialDate={new Date(2026, 11, 14)}
          loading={demoState === "loading"}
          error={
            demoState === "error"
              ? "A simulated error occurred while loading events."
              : null
          }
          onRetry={() => setDemoState("normal")}
        />

        <footer className="app-footer">
          <p>
            Planora — Calendar Month View | FE-005
          </p>

          <p>
            Developed by Gone Sai Prasad
          </p>

          <span>
            Frontend prototype using fictional data.
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;