const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { createBooking, listMyBookings, cancelBooking } = require("../controller/bookingController");

const router = express.Router();


router.use(authMiddleware);
router.get("/me", listMyBookings);
router.delete("/:id/cancel", cancelBooking);

module.exports = router;
