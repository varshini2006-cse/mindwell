# Mental Health App Backend

A Node.js Express API backend for the Mental Health App, providing secure data storage and user authentication.

## Features

- **User Authentication**: Register/login with JWT tokens
- **Mood Tracking**: Store and retrieve mood entries
- **Journaling**: Secure journal entries with anonymity option
- **Counselor Booking**: Schedule and manage appointments
- **Chat Transcripts**: Store chatbot conversations
- **PostgreSQL Database**: Cloud-ready relational database

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database (via `pg`)
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## Installation

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env` file and update `JWT_SECRET` with a secure random string
   - Configure PostgreSQL credentials:
     - `DB_HOST=localhost`
     - `DB_PORT=5432`
     - `DB_USER=postgres`
     - `DB_PASSWORD=root`
     - `DB_NAME=db`
   - Optionally change `PORT` (default: 5000)

4. Start the server:

   ```bash
   npm start
   ```

   For development with auto-restart:

   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Moods

- `GET /api/moods` - Get all mood entries
- `POST /api/moods` - Add new mood entry
- `PUT /api/moods/:id` - Update mood entry
- `DELETE /api/moods/:id` - Delete mood entry

### Journal

- `GET /api/journal` - Get all journal entries
- `POST /api/journal` - Add new journal entry
- `PUT /api/journal/:id` - Update journal entry
- `DELETE /api/journal/:id` - Delete journal entry
- `GET /api/journal/export` - Export journal as JSON

### Bookings

- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Chat

- `GET /api/chat` - Get chat transcripts
- `POST /api/chat` - Add chat message/response
- `DELETE /api/chat` - Clear chat transcript

### Health Check

- `GET /api/health` - Server health status

## Authentication

All endpoints except `/api/auth/*` require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Database Schema

The SQLite database includes the following tables:

- `users` - User accounts
- `moods` - Mood tracking entries
- `journal_entries` - Journal content
- `bookings` - Counselor appointments
- `chat_transcripts` - Chatbot conversations

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS enabled for frontend integration
- Input validation on all endpoints
- SQL injection protection via prepared statements

## Development

The server will automatically create the database and tables on first run. The database file `mental_health.db` will be created in the backend directory.

## Frontend Integration

Update your React app to use these API endpoints instead of localStorage. You'll need to:

1. Add password fields to login/register forms
2. Store JWT tokens in localStorage or secure storage
3. Include Authorization headers in API requests
4. Handle token expiration and refresh

## License

ISC
