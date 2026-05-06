# Mental Health App

A React single-page application designed to support mental wellness through mood tracking, journaling, self-assessment, counselor booking, guided exercises, supportive resources, and an integrated chatbot-style support assistant.

## Overview

This app gives users a lightweight mental health toolkit with a secured dashboard, personal tracking utilities, educational content, and a simple conversational support experience.

Key capabilities:
- User login and registration flow
- Mood tracking dashboard with chart visualization
- Daily journal entries and export support
- Self-assessment questionnaire with scoring feedback
- Counselor booking and appointment management
- Guided breathing, grounding, and relaxation exercises
- Theory and resources pages for psychoeducation
- Built-in support chatbot with compassionate, rule-based responses
- Profile settings including display name and dark mode preference

## Folder Structure

- `src/App.js` — main routing and authentication handling
- `src/components/` — reusable components and features
  - `Navbar.js` — navigation, login/logout controls, and chat/profile links
  - `Login.js` / `Register.js` — authentication UI
  - `Chatbot.js` — conversational support interface
  - `MoodTracker.js` — mood entry, charting, and history
  - `Journal.js` — journaling, export, delete, anonymous mode
  - `SelfAssessment.js` — quick symptom scoring assessment
  - `CounselorBooking.js` — counselor scheduling and cancellation
- `src/pages/` — page-level views for the app
  - `Dashboard.js`, `MoodPage.js`, `JournalPage.js`, `BookingPage.js`, `Chat.js`, `Theory.js`, `Resources.js`, `Exercises.js`, `Profile.js`

## Technologies

- React 19
- React Router DOM 7
- Create React App
- Chart.js + React Chart.js 2
- Browser `localStorage` for persistence

## Installation

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open the app in a browser at `http://localhost:3000`.

## Usage

- Register or log in with an email address.
- Use the navigation bar to access mood tracking, journaling, booking, exercises, theory content, and resources.
- Chat with the support assistant for informational prompts and encouragement.
- Save moods, journal entries, assessment results, and bookings locally in your browser.
- Configure your display name and dark mode preference in the Profile page.

## Data Persistence

This app stores user data in the browser using `localStorage`:
- `user` — logged-in email
- `moods` — mood tracker entries
- `journal` — journal entries
- `bookings` — counselor appointments
- `chat_transcript` — chat history
- `displayName` / `darkMode` — profile preferences

> Note: This app is a front-end prototype with no backend API or external database connection.

## Scripts

- `npm start` — run the development server
- `npm run build` — compile the production build
- `npm test` — launch the test runner

## Additional Documentation

- `architecture.md` — detailed architecture and component relationships.
- `features.md` — detailed feature descriptions.
