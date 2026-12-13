// Booking history and cancellation are scoped to the authenticated user.
const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { createBooking, listMyBookings, cancelBooking } = require("../controller/bookingController");

const router = express.Router();


router.use(authMiddleware);
router.get("/me", listMyBookings);
router.post("/:id/cancel", cancelBooking);

module.exports = router;
