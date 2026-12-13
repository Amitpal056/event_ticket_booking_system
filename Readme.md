# About Project #

This project name is ***Event Ticket Booking System *** where user can book tickets and admin creates events. Project is made Test-Driven Development (TDD) and have clean code with proper comments.
Every change in project is pushed with proper commit description. 

##### Technology-Stack #####
        ---FrontEnd---
            React, tailwind, HTML, CSS
        --- Backend ---
            Node.js, Express.js, Mongoose, Bcrypt, jsonwebtokens, cookie-parser, cors
        --- Database ---
            MongoDB

##### Roles #####
    1. Admin --- Create an event, delete an event, update an event, add seats to event
        :::description::: -->
            An admin can create/edit an event on or after today's date
            Admin can edit only events and add seats and delete events that has not started yet
            Admin can only decrease seats to minimum booked seats not more than that
            Admin also have privilege of user's funtionality in its dashboard
    2. User --- Book a ticket , filter events according category, seach events using name, event code, date range, price range , venue
        :::description::: -->
            An user can book tickets of events that has not started/passed
            An user can book number of tickets only available seats
            An user can cancel a ticket of that event which is not started/passed
            An user can view my bookings 
            An user can search events according to filters(name, event code, date range, price range, venue)
##### Security #####
    1. Password Security -- Password saved on database are hashed form (using bcrypt)
    2. User authentication -- Users are authenticated by ***JWT*** tokens verification 
    3. Protected Routes -- Every route is protected with authMiddleware (for authentication)
    4. Admin route protection -- Every admin functionality is protected by adminMiddleware and  on frontend it confirms by role so that user can not access it.

##### Models #####
    1. Event :- Unique id, unique event code, name, venue, category, date, time, price, seats, booked seats, booking [array of every ticket booking document ref : booking]
    2. Booking :- unique id, user id, event object, ticket quantity, total price, status [confirmed, cancelled] , timestamp
    3. User :- unique id, full name, email(unique), password(more than 8 characters), role (user, admin)

##### API'S #####
    | Method | Endpoint | Auth Required (Admin Only) | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/auth/register` | No | Register a new user |
| `POST` | `/auth/login` | No | Login a existing user |
| `POST` | `/events` | Yes | Admin can add a new event |
| `GET` | `/events` | No | View list of all Events |
| `GET` | `/events/search` | No | Search for events by filters |
| `PUT` | `/events/:id` | Yes | Update and existing event |
| `DELETE` | `/events/:id` | Yes | Delete an event |
| `POST` | `/events/:id/book` | No | Book a ticket of event |
| `POST` | `/events/:id/add-seats` | Yes | Admin can seats to existing event |
| `GET` | `/bookings/me` | No | Book a ticket for upcoming event|
| `POST` | `/bookings/:id/cancel` | No | Cancel a ticket |


##### Business Logics #####
    1. No two events can have same event code 
    2. Number of tickets are whole number
    3. Tickets can not exceed available seats
    4. Passed events can not booked
    5. Passed events can not edit,delete,add seats
    6. Every booking is stored on database
    7. Only use who booked ticket can only cancel booking
    8. After cancel bookings tickets available seats increasing


## INSTRUCTION FOR LOCALLY SETUP ##

    1. Frontend 
        ```bash
            cd client 
        ```
        ** Install Dependencies **
        ``` bash
            npm i vite react-router-dom lucide-react tailwindcss @tailwindcss/vite 
        ```
        *** Setup Tailwind ***
        IN VITE.CONFIG.TS --
            import { defineConfig } from 'vite'
            import tailwindcss from '@tailwindcss/vite'
                export default defineConfig({
                     plugins: [
                        tailwindcss(),
                    ],
                })
        IN INDEX.CSS
            @import "tailwindcss";

        ** Start frontend **
            npm run dev --or-- npx vite 

        ** .env file in root client ** 
            VITE_API_URL = "http://localhost:3000"
    2. Backend 
        ```bash
            cd server
        ```

        ** Install dependencies 
            ```bash
                npm i cors cookie-parser jsonwebtokens nodemon bcrypt  express mongoose dotenv
            ```
        ** Start Server ** 
            -- In package.json 
            [!IMPORTANT]
                change "main" : "server.js"
            -- Command --
             nodemon server.js --or-- node server.js
        ** .env file in root server ** 
            PORT = 3000
            ORIGIN = "http://localhost:5173"
            MONGODB_URI = "mongodb://localhost:27017/TicketBooking"
            SECRET = "amit@test123"
            ENVIRONMENT = "development"

## Final application in action ##
##### Screenshots #####

![SignIn/SignUp](./Screenshots/signin-signup.png)
    --- Admin ---

        ![Admin Homepage](./Screenshots/admin-homepage.png)
        ![Add Event Form](./Screenshots/add-events-adminonly.png)
        ![Add Seats](./Screenshots/add-seats-adminonly.png)
        ![Delete Events](./Screenshots/event-delete-adminonly.png)
        ![Update events details](./Screenshots/events-update-adminonly.png)

    --- Users ---

        ![User Homepage](./Screenshots/user-homepage.png)
        ![Showing All events](./Screenshots/all-events-listings.png)
        ![Category filtering](./Screenshots/category-filter.png)
        ![User's Bookings](./Screenshots/my-bookings-section.png)
        ![Searching Events](./Screenshots/searching-events.png)
        ![Ticket Bookings](./Screenshots/ticket-bookings.png)

    --- Popups for necessary message on api callings ---

        ![Pop Up](./Screenshots/pop-up.png)
        ![Pop Up](./Screenshots/pop-up-cancellation.png)
        *** and many more ***


### My AI usage ###

##### Frontend #####

    LoginSignUp.jsx
        I used chatGpt for boilerplate code of login and signup 

    Event dashboard
        I used copilot for boilerplate code of event booking dashboard
    Creating event
        I used chatGPT for date validation (admin can't choose previous dates for event creation)
    Searching event
        I used codex for make the api calling for searching events and also implement clear filter button
    Listing events
        I used Codex for list all events on dashboard but past event shown at the end and could not by booked 
    Styling and UI upgrading 
        I used Gemini for updating the styling of components and input tags
        I used codex for my booking drawer scrollable, disable buttons of passed/started events and made a pop-up window for alerts/confirmation
    
##### Backend #####

server
    jest.config.js and test/auth.test.js
        -i used chatgpt for making the blueprint of test for authentication route
        -used chatGPT for test running and finding the failure   points in my code 
        -used codex for further test writing for 
    searchEvent api
        - I used codex for searching events and filtering events for api events/search 

Used AI -Codex- in the end of project for proper comments in my project for code readability 