# Event Ticket Booking System

This project is an event ticket booking system where users can book tickets and admins can create events. The project follows a test-driven development approach and aims to keep the code clean and well-documented.

Changes are pushed with descriptive commit messages.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Tailwind CSS, HTML, CSS |
| Backend | Node.js, Express.js, Mongoose, Bcrypt, JSON Web Tokens, cookie-parser, CORS |
| Database | MongoDB |

## Roles

### Admin

- Create, update, and delete events, and add seats.
- Create or edit events on or after today's date.
- Edit events, add seats, or delete events only before they have started.
- Decrease seats only down to the number of already-booked seats.
- Use the same functionality available to users.

### User

- Book tickets for events that have not started or passed.
- Book only the number of tickets currently available.
- Cancel tickets for events that have not started or passed.
- View personal bookings.
- Filter events by category.
- Search events by name, event code, date range, price range, or venue.

## Security

- Passwords are stored as bcrypt hashes.
- Users are authenticated by verifying JWTs.
- Protected routes use authentication middleware.
- Admin functionality is protected by admin middleware and role checks in the frontend.

## Models

### Event

Unique ID, unique event code, name, venue, category, date, time, price, seats, booked seats, and references to bookings.

### Booking

Unique ID, user ID, event reference, ticket quantity, total price, status (`confirmed` or `cancelled`), and timestamp.

### User

Unique ID, full name, unique email, password, and role (`user` or `admin`).

## API

| Method | Endpoint | Admin required | Description |
| --- | --- | :---: | --- |
| `POST` | `/auth/register` | No | Register a new user |
| `POST` | `/auth/login` | No | Log in an existing user |
| `POST` | `/events` | Yes | Create an event |
| `GET` | `/events` | No | View all events |
| `GET` | `/events/search` | No | Search events using filters |
| `PUT` | `/events/:id` | Yes | Update an event |
| `DELETE` | `/events/:id` | Yes | Delete an event |
| `POST` | `/events/:id/book` | No | Book tickets for an event |
| `POST` | `/events/:id/add-seats` | Yes | Add seats to an event |
| `GET` | `/bookings/me` | No | View personal bookings |
| `POST` | `/bookings/:id/cancel` | No | Cancel a booking |

## Business Logic

1. Event codes must be unique.
2. Ticket quantities must be whole numbers.
3. Bookings cannot exceed the number of available seats.
4. Tickets cannot be booked for events that have passed.
5. Events cannot be edited, deleted, or have seats added after they have started.
6. Every booking is stored in the database.
7. Users can cancel only their own bookings.
8. Seats become available again when a booking is cancelled.

## Local Setup

### Frontend

```bash
cd client
npm install vite react-router-dom lucide-react tailwindcss @tailwindcss/vite
```

#### Tailwind setup

In `vite.config.ts`:

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

In `index.css`:

```css
@import "tailwindcss";
```

Start the frontend:

```bash
npm run dev
# or
npx vite
```

Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

### Backend

```bash
cd server
npm install cors cookie-parser jsonwebtoken nodemon bcrypt express mongoose dotenv
```

Start the server:

```bash
nodemon server.js
# or
node server.js
```

In `package.json`, set `"main"` to `"server.js"`.

Create a `.env` file in the `server` directory:

```env
PORT=3000
ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/TicketBooking
SECRET=your-secret
ENVIRONMENT=development
```

## Screenshots

### Sign in and sign up

![Sign in and sign up](./Screenshots/signin-signup.png)

### Admin

![Admin homepage](./Screenshots/admin-homepage.png)
![Add event form](./Screenshots/add-events-adminonly.png)
![Add seats](./Screenshots/add-seats-adminonly.png)
![Delete event](./Screenshots/event-delete-adminonly.png)
![Update event details](./Screenshots/events-update-adminonly.png)

### User

![User homepage](./Screenshots/user-homepage.png)
![All event listings](./Screenshots/all-events-listings.png)
![Category filtering](./Screenshots/category-filter.png)
![My bookings section](./Screenshots/my-bookings-section.png)
![Event search](./Screenshots/searching-events.png)
![Ticket bookings](./Screenshots/ticket-bookings.png)

### Notifications

![Popup](./Screenshots/pop-up.png)
![Cancellation popup](./Screenshots/pop-up-cancellation.png)

And many more.

## AI Usage

### Frontend

- `LoginSignUp.jsx`: ChatGPT was used for login and signup boilerplate.
- Event dashboard: Copilot was used for dashboard boilerplate.
- Event creation: ChatGPT was used for date validation so admins cannot choose past dates.
- Event search: Codex was used to implement API calls and a clear-filter button.
- Event listings: Codex was used to list events and place past events at the end, where they cannot be booked.
- Styling: Gemini was used to update the styling of the interface and input fields. Codex was used to make the bookings drawer scrollable, disable actions for started or past events, and add popup messages.

### Backend

- `jest.config.js` and `tests/auth.test.js`: ChatGPT and Codex were used to help create and extend authentication tests and identify test failures.
- Event search API: Codex was used to implement event search and filtering.
- Codex was used to improve code comments for readability.
