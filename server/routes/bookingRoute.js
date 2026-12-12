const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { createBooking, listMyBookings, cancelBooking } = require("../controller/bookingController");

const router = express.Router();


router.use(authMiddleware);
router.get("/mine", listMyBookings);
router.post("/", createBooking);
router.delete("/:id", cancelBooking);

module.exports = router;
