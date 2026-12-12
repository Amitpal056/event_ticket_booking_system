require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// setting and getting cookies ----
app.use(cookieParser());

// make the data in readable form that comes from frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//cors for accessing the backend to frontend
app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
  }),
);

//routing import
const authRoute = require("./routes/authRoute");
const eventRoute = require("./routes/eventRoute");
const bookingRoute = require("./routes/bookingRoute")

//routes

app.use("/auth", authRoute);
app.use("/events", eventRoute);
app.use("/bookings",bookingRoute);

module.exports = app;
