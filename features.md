# Application Features

## Authentication

- Users log in with an email address.
- Registration is simulated and redirects to login after success.
- Auth state is stored in `localStorage.user` so signed-in status persists between refreshes.
- Private routes are guarded in `App.js`; unauthenticated users are redirected to `/`.

## Navigation and layout

- The top navigation bar links to all major app pages.
- The nav bar also exposes the chat and profile pages.
- Logout clears `localStorage.user` and returns the user to the login screen.

## Dashboard

- The dashboard is the primary landing page for signed-in users.
- It integrates several wellness tools in one view:
  - `SelfAssessment` for quick symptom scoring.
  - `MoodTracker` for logging and visualizing mood history.
  - `Journal` for creating and reviewing entries.
  - `CounselorBooking` for scheduling sessions.
  - `Chatbot` compact mode for fast support.
- It includes a quick tips card with self-help reminders.

## Mood Tracker

- Mood tracking supports both preset moods and custom labels.
- Users can save a mood entry along with optional notes.
- Entries are timestamped with the current date/time.
- A bar chart displays counts of `Happy`, `Calm`, `Anxious`, and `Sad` moods.
- Past entries are visible in a collapsible history list.

## Journal

- Users write free-form journal entries in a text area.
- Entries can be marked as anonymous.
- Journal entries are timestamped and displayed in reverse chronological order.
- Entries may be deleted individually.
- Saved journal data can be exported as a downloadable JSON file.

## Self-Assessment

- The self-assessment feature presents three evidence-inspired questions.
- Each answer is scored from 0 to 3.
- Total score determines one of three outcomes:
  - `Minimal Depression`
  - `Mild Depression`
  - `Seek Professional Help`
- This provides immediate feedback for user reflection.

## Counselor Booking

- Users select a counselor from a preset list.
- They choose both date and time for the appointment.
- Bookings are stored in `localStorage.bookings`.
- Upcoming bookings are shown in a list with cancel controls.

## Support Chatbot

- The chatbot keeps session history in `localStorage.chat_transcript`.
- It accepts free-form user messages.
- It generates supportive responses based on keyword detection:
  - Crisis-related keywords prompt emergency advice.
  - Sadness- and anxiety-related keywords prompt coping suggestions.
  - Help- and counselor-related keywords prompt booking suggestions.
- The chat can be cleared to reset the conversation.
- The dashboard includes a compact chat version for quick support.

## Guided Exercises

- The exercises page includes three self-guided tools:
  - 4-4-6 breathing: inhale 4 seconds, hold 4 seconds, exhale 6 seconds.
  - 5-4-3-2-1 grounding: name sensory details to calm the mind.
  - Progressive Muscle Relaxation: tense and release muscle groups.
- These activities are designed for immediate stress reduction.

## Theory and Resources

- The theory page explains mood monitoring, self-assessment, journaling, and evidence-based techniques.
- It offers structured guidance for using the app and reflecting on feelings.
- The resources page lists crisis hotlines, professional organizations, and self-help recommendations.
- External links open in a new browser tab.

## Profile and Preferences

- Users can set a display name to personalize the app.
- Dark mode is available via a preference toggle.
- Preferences are saved to `localStorage.displayName` and `localStorage.darkMode`.
- Dark mode applies a `dark` class to the page body.

## Data Persistence

- All core app data is saved locally in the browser.
- This includes user sessions, mood logs, journal entries, bookings, chat transcripts, and preferences.
- Since the app is front-end only, data does not sync across devices.

## Notes and limitations

- The app is a demo/prototype and not a fully secure mental health platform.
- There is no backend authentication or database storage.
- Chatbot responses are rule-based and informational only.
- Users in crisis should seek professional support immediately.
