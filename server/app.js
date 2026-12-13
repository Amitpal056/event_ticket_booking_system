require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// Parse cookies before authentication middleware reads the session token.
app.use(cookieParser());

// Accept JSON and URL-encoded request bodies from the client.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Allow the configured frontend origin to make credentialed requests.
app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
  }),
);

// Keep route definitions separate from app-level middleware setup.
const authRoute = require("./routes/authRoute");
const eventRoute = require("./routes/eventRoute");
const bookingRoute = require("./routes/bookingRoute")

// Mount each API group under the prefix used by the frontend.

app.use("/auth", authRoute);
app.use("/events", eventRoute);
app.use("/bookings",bookingRoute);

module.exports = app;
