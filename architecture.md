# Application Architecture

## High-level design

The Mental Health App is a React single-page application built with Create React App. The app relies on client-side routing via `react-router-dom` and persists user data through browser `localStorage`.

## Main application shell

- `src/App.js` is the application shell.
- It uses `BrowserRouter` from `react-router-dom` to define routes.
- It tracks the logged-in user with `useState`.
- On mount, it reads `localStorage.user` and restores the session.
- Routes for feature pages are protected by conditional rendering and `Navigate` redirects.

## Navigation

- `src/components/Navbar.js` renders the app navigation bar.
- It shows links for all pages and includes the logout action.
- Logout removes `localStorage.user` and clears the app state.

## Component hierarchy and page organization

### Dashboard and widgets
- `src/pages/Dashboard.js` aggregates the app’s primary wellness widgets.
- It embeds the following components:
  - `SelfAssessment` — quick questionnaire
  - `MoodTracker` — mood logging and charting
  - `Journal` — entry creation and review
  - `CounselorBooking` — appointment scheduling
  - `Chatbot` — compact support chat widget

### Dedicated pages
- `src/pages/MoodPage.js` displays the full mood tracker.
- `src/pages/JournalPage.js` renders the journal interface.
- `src/pages/BookingPage.js` renders counselor booking.
- `src/pages/Chat.js` renders the full chatbot.
- `src/pages/Theory.js` presents psychoeducational content.
- `src/pages/Resources.js` presents crisis and support resources.
- `src/pages/Exercises.js` presents guided wellness exercises.
- `src/pages/Profile.js` provides profile and preference controls.

## Feature component responsibilities

### `Login.js`
- Collects user email input.
- Saves the email string to `localStorage.user`.
- Calls `setUser` to update app authentication state.

### `Register.js`
- Captures an email address.
- Simulates registration by alerting success.
- Redirects to login.

### `MoodTracker.js`
- Loads mood history from `localStorage.moods`.
- Lets users choose a preset mood or type a custom mood.
- Saves entries with timestamp and note data.
- Renders a `Chart.js` bar chart of mood counts.
- Displays history in a collapsible list.

### `Journal.js`
- Loads journal entries from `localStorage.journal`.
- Supports anonymous entries via checkbox.
- Saves new entries with timestamp and anonymity flag.
- Allows deletion of individual entries.
- Enables export as `journal.json`.

### `SelfAssessment.js`
- Presents a three-question survey.
- Uses score values from 0 to 3.
- Calculates total score and maps it to a recommendation.

### `CounselorBooking.js`
- Stores booking data in `localStorage.bookings`.
- Provides counselor selection, date, and time slot.
- Adds appointments locally and shows upcoming bookings.
- Supports cancellation of booked appointments.

### `Chatbot.js`
- Loads stored chat transcript from `localStorage.chat_transcript`.
- Persists every message to `localStorage`.
- Generates support responses with keyword rules.
- Includes a compact dashboard version and a full page version.
- Provides a clear-history button.

### `Profile.js`
- Reads `displayName` and `darkMode` from `localStorage`.
- Allows users to update display name.
- Toggles dark mode state and persists it.
- Applies the `dark` CSS class to the document body.

## Data flow and persistence

### Persisted keys
- `user` — current authenticated user email
- `moods` — mood entry history array
- `journal` — user journal entry array
- `bookings` — booked counselor appointments
- `chat_transcript` — chat conversation history
- `displayName` — saved preference value
- `darkMode` — string value `1` or `0`

### Lifecycle behavior
- On app load, `App.js` recovers `user` and builds session state.
- Each feature component independently reads/writes its own data key.
- UI state is updated immediately in React state and synced back to `localStorage`.

## Styling and UI

- The app uses shared CSS in `src/App.css`.
- Many layouts are built with inline styles for cards, grids, spacing, and responsive blocks.
- The `dark` body class is used to enable dark mode styling.

## Security and limitations

- Authentication is not secure: email login is simulated and stored locally.
- No backend or server-side validation exists.
- Data is only persistent on the browser where the app is used.
- The chatbot is a rule-based assistant and is not intended as professional mental health care.

## Extension points

- Add a backend API for secure authentication and persistent user storage.
- Replace the chatbot rule engine with a real conversational AI service.
- Add more self-assessment items and data analytics.
- Improve UI accessibility and responsive behavior.
