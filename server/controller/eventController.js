// Implements event creation, search, listing, admin updates, and seat operations.
const mongoose = require("mongoose");
const eventModel = require("../models/Event");
const bookingModel = require("../models/Booking");

// Form/API field names accepted when creating or updating an event.
const eventFields = [
  "eventName",
  "eventVenue",
  "eventCategory",
  "eventDate",
  "eventPrice",
  "eventCode",
  "eventTime",
  "eventSeats",
];
// Maps form field names to the model's stored property names.
const fieldMap = {
  eventName: "name",
  eventVenue: "venue",
  eventCategory: "category",
  eventDate: "date",
  eventTime: "time",
  eventPrice: "price",
  eventSeats: "seats",
  eventCode: "eventCode",
};

const hasEventStarted = (event) => {
  // The event's calendar date and start time are stored in separate fields.
  if (!event?.date) return false;
  const eventDay = new Date(event.date).toISOString().slice(0, 10);
  const startTime = new Date(`${eventDay}T${event.time || "00:00"}:00`);
  return !Number.isNaN(startTime.getTime()) && startTime <= new Date();
};

const validateEvent = (body, partial = false) => {
  const fields =
    partial ?
      eventFields.filter((field) => body[field] !== undefined)
    : eventFields;
  if (
    !partial &&
    eventFields.slice(0, 5).some((field) => body[field] === undefined)
  )
    return "Name, venue, category, date, and price are required";
  if (
    fields.includes("name") &&
    (typeof body.name !== "string" || !body.name.trim())
  )
    return "Name must be a non-empty string";
  if (
    fields.includes("venue") &&
    (typeof body.venue !== "string" || !body.venue.trim())
  )
    return "Venue must be a non-empty string";
  if (
    fields.includes("category") &&
    (typeof body.category !== "string" || !body.category.trim())
  )
    return "Category must be a non-empty string";
  if (
    fields.includes("date") &&
    (Number.isNaN(Date.parse(body.date)) || typeof body.date !== "string")
  )
    return "Date must be a valid date";
  if (
    fields.includes("price") &&
    (!Number.isFinite(Number(body.price)) || Number(body.price) < 0)
  )
    return "Price must be a non-negative number";
  if (fields.includes("description") && typeof body.description !== "string")
    return "Description must be a string";
  return null;
};

const createEvent = async (req, res) => {
  try {
    // Convert the form's event-prefixed field names to the model's field names.
    const event = await eventModel.findOne({ eventCode: req.body.eventCode });
    if (event) {
      return res.status(409).json({
        success: false,
        message: "Event Code already exists",
      });
    }

    const newEvent = await eventModel.create({
      name: req.body.eventName,
      venue: req.body.eventVenue,
      eventCode: req.body.eventCode,
      category: req.body.eventCategory,
      date: req.body.eventDate,
      time: req.body.eventTime,
      price: req.body.eventPrice,
      seats: req.body.eventSeats,
    });
    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      event: newEvent,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const listEvents = async (req, res) => {
  try {
    const events = await eventModel.find().sort({ date: 1, time: 1 });

    if (!events) {
      return res.status(404).json({
        success: false,
        message: "Not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Events Fetched successfully",
      events,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not load events" });
  }
};

const searchEvents = async (req, res) => {
  try {
    // Combine every supplied filter; name searches match either name or event code.
    const filter = {};
    for (const field of ["venue", "category"]) {
      if (req.query[field])
        filter[field] = { $regex: req.query[field], $options: "i" };
    }
    if (req.query.name) {
      const searchTerm = req.query.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: searchTerm, $options: "i" } },
        { eventCode: { $regex: searchTerm, $options: "i" } },
      ];
    }
    const from = req.query.startDate || req.query.dateFrom;
    const to = req.query.endDate || req.query.dateTo;
    if (from && Number.isNaN(Date.parse(from)))
      return res
        .status(400)
        .json({ success: false, message: "Invalid start date" });
    if (to && Number.isNaN(Date.parse(to)))
      return res
        .status(400)
        .json({ success: false, message: "Invalid end date" });
    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
    const minPrice = req.query.minPrice;
    const maxPrice = req.query.maxPrice;
    if (
      (minPrice !== undefined &&
        (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) ||
      (maxPrice !== undefined &&
        (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "Price range must contain non-negative numbers",
      });
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
    }
    const events = await eventModel.find(filter).sort({ date: 1, time: 1 });
    return res.json({ success: true, events });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not search events" });
  }
};

const updateEvent = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid event id" });
  }

  // Map form keys to schema keys and ignore empty fields so partial edits work.
  const updates = Object.fromEntries(
    Object.entries(fieldMap)
      .filter(([bodyKey]) => {
        const val = req.body[bodyKey];
        return val !== undefined && val !== null && String(val).trim() !== "";
      })
      .map(([bodyKey, dbKey]) => [dbKey, req.body[bodyKey]]),
  );

  if (!Object.keys(updates).length) {
    return res.status(400).json({
      success: false,
      message: "At least one event field is required",
    });
  }

  // Validate the mapped values before converting them to schema types.
  const validationError = validateEvent(updates, true);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  // Convert and normalize values before passing them to Mongoose.
  if (updates.name) updates.name = updates.name.trim();
  if (updates.venue) updates.venue = updates.venue.trim();
  if (updates.category)
    updates.category = updates.category.trim().toLowerCase();
  if (updates.eventCode) updates.eventCode = updates.eventCode.trim();
  if (updates.price !== undefined) updates.price = Number(updates.price);
  if (updates.seats !== undefined) updates.seats = Number(updates.seats);
  if (updates.date) updates.date = new Date(updates.date);

  try {
    // Check the original event start before allowing any changes to it.
    const currentEvent = await eventModel.findById(req.params.id);
    if (!currentEvent) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }
    if (hasEventStarted(currentEvent)) {
      return res.status(409).json({
        success: false,
        message: "Events cannot be updated after they have started",
      });
    }

    const event = await eventModel.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }

    return res.json({
      success: true,
      message: "Event successfully updates",
      event,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteEvent = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return res
      .status(400)
      .json({ success: false, message: "Invalid event id" });
  try {
    const event = await eventModel.findByIdAndDelete(req.params.id);
    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    return res.json({
      success: true,
      message: "Event deleted successfully",
      event,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not delete event" });
  }
};

const addSeats = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return res
      .status(400)
      .json({ success: false, message: "Invalid event id" });
  try {
    // Load first so the request can be rejected after the event's start time.
    const event = await eventModel.findById(req.params.id);
    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });

    if (hasEventStarted(event))
      return res.status(409).json({
        success: false,
        message: "Seats cannot be added after the event has started",
      });

    const extraSeats = Number(req.body.extraSeats);
    event.seats += extraSeats;
    await event.save();
    return res.json({
      success: true,
      message: "Seats added",
      event,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not delete event" });
  }
};

const bookEvent = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return res
      .status(400)
      .json({ success: false, message: "Invalid event id" });
  try {
    // Create a booking record and increment the event's booked-seat count.
    const event = await eventModel.findById(req.params.id);
    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });

    if (event.seats - event.bookedSeats < req.body.tickets) {
      return res.status(422).json({
        success: false,
        message: "Seats are not available this much ",
      });
    }
    const booking = await bookingModel.create({
      event : event._id,
      user: req.user.userId,
      quantity: req.body.tickets,
      totalPrice: req.body.tickets * event.price,
    });
    event.booking.push(booking._id);
    event.bookedSeats += req.body.tickets;
    await event.save();
    return res.json({
      success: true,
      message: "Tickets Booked",
      booking,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not book tickets" });
  }
};

module.exports = {
  createEvent,
  listEvents,
  searchEvents,
  updateEvent,
  deleteEvent,
  addSeats,
  bookEvent,
};
