const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
const { createEvent, listEvents, searchEvents, updateEvent, deleteEvent } = require("../controller/eventController");


const router = express.Router();

// api are coming from frontend are /events/
router.use(authMiddleware);
router.get("/search", searchEvents);
router.get("/", listEvents);
router.post("/",authMiddleware, adminMiddleware, createEvent);
router.put("/:id", adminMiddleware, updateEvent);
router.delete("/:id", authMiddleware, adminMiddleware, deleteEvent);

module.exports = router;
