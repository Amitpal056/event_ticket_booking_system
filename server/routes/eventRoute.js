// Event browsing requires a session; mutations also require the admin role.
const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
const { createEvent, listEvents, searchEvents, updateEvent, deleteEvent,addSeats,bookEvent } = require("../controller/eventController");


const router = express.Router();

// Apply authentication once so every route below receives the signed-in user.
router.use(authMiddleware);
router.get("/search", searchEvents);
router.get("/", listEvents);
router.post("/", adminMiddleware, createEvent);
router.put("/:id", adminMiddleware, updateEvent);
router.delete("/:id",adminMiddleware, deleteEvent);
router.post("/:id/add-seats",adminMiddleware, addSeats);
router.post("/:id/book",bookEvent)

module.exports = router;
