# Planora - Calendar Month View

Planora is a responsive calendar application built using
React and TypeScript. It helps users view monthly events,
navigate between months and check their daily schedules.

This project was developed as part of the FE-005
Frontend Development introductory internship assessment.

## Live Demo

[Open Planora Calendar](https://planora-calendar-tau.vercel.app/)

The application is deployed on Vercel and is
publicly accessible without authentication.

## Project Details

- Developer: Gone Sai Prasad
- Assessment ID: FE-005
- Domain: Frontend Development
- Task: Calendar Month View

## Features

- Monthly calendar with a seven-column layout
- Previous and next month navigation
- Today button
- Date selection and daily schedule
- Colour-coded event categories
- Team and student schedule datasets
- Light and dark mode
- Loading, empty and error states
- Invalid and duplicate event handling
- Keyboard navigation
- Responsive desktop, tablet and mobile layouts
- Reusable calendar component with typed props

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Building reusable UI components |
| TypeScript | Type safety and structured data |
| Vite | Development server and production build |
| CSS | Styling and responsive layouts |
| Lucide React | User interface icons |
| Vitest | Automated unit testing |
| ESLint | Code quality checks |
| Git | Version control |
| GitHub | Source code hosting |

## Project Structure

```text
planora-calendar/
├── public/
│   └── planora.svg
├── src/
│   ├── components/
│   │   ├── Calendar.tsx
│   │   ├── CalendarHeader.tsx
│   │   ├── CalendarGrid.tsx
│   │   └── EventDetails.tsx
│   ├── data/
│   │   └── mockEvents.ts
│   ├── utils/
│   │   └── calendarUtils.ts
│   ├── tests/
│   │   └── calendar.test.ts
│   ├── types.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/gonesaiprasad/planora-calendar.git
```

Open the project folder:

```bash
cd planora-calendar
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Reusable Calendar Component

The Calendar component receives event data and UI state
through TypeScript props. It is independent of the
selected dataset and can be reused in other applications.

```tsx
<Calendar
  events={teamEvents}
  initialDate={new Date(2026, 11, 14)}
  loading={false}
  error={null}
/>
```

The same component can display the student schedule by
passing studentEvents instead of teamEvents.

## UI States

| State | Behaviour |
|---|---|
| Normal | Displays the calendar and scheduled events |
| Loading | Displays a loading indicator |
| Empty | Displays the calendar with no events |
| Error | Displays an error message and retry button |
| Invalid data | Ignores invalid events and displays a warning |

The demo state selector allows users to test these
conditions without changing the source code.

## Keyboard Accessibility

- Tab: Move between interactive controls
- Enter or Space: Activate buttons
- Left and Right arrows: Navigate between days
- Up and Down arrows: Navigate between weeks

## Testing

The project includes 37 automated unit tests.

| Test Category | Passed |
|---|---|
| Calendar date utilities | 17/17 |
| Date and event validation | 14/14 |
| Event data and reusability | 6/6 |
| Total | 37/37 |

Run automated tests:

```bash
npm test
```

Check code quality:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

All 37 unit tests, ESLint checks and the production
build completed successfully during local development.

## Data and Scope

This is a standalone frontend prototype. All events
are fictional and created for demonstration purposes.

Loading and error states are simulated. No backend,
database or real company integration is required.

## Future Improvements

- Add, edit and delete events
- Event search and filtering
- Weekly and daily calendar views
- Persistent event storage
- Backend integration

## Author

Gone Sai Prasad

Developed for the FE-005 Frontend Development
introductory internship assessment.