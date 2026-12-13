// Creates bookings, lists the current user's history, and processes cancellations.
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Event = require("../models/Event");

const createBooking = async (req, res) => {
  // Validate the requested quantity and event identifier before touching inventory.
  const quantity = Number(req.body.quantity);
  if (
    !mongoose.isValidObjectId(req.body.eventId) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 8
  )
    return res
      .status(400)
      .json({
        success: false,
        message: "Choose an event and between 1 and 8 tickets",
      });
  try {
    const now = new Date();
    const event = await Event.findOneAndUpdate(
      {
        _id: req.body.eventId,
        date: { $gt: now },
        $expr: {
          $gte: [{ $subtract: ["$totalSeats", "$bookedSeats"] }, quantity],
        },
      },
      { $inc: { bookedSeats: quantity } },
      { returnDocument: "after" },
    );
    if (!event) {
      // Distinguish a missing event, a started event, and insufficient capacity.
      const existing = await Event.findById(req.body.eventId);
      if (!existing)
        return res
          .status(404)
          .json({ success: false, message: "Event not found" });
      if (existing.date <= now)
        return res
          .status(409)
          .json({ success: false, message: "This event has already started" });
      return res
        .status(409)
        .json({ success: false, message: "Not enough seats are available" });
    }
    try {
      // Reserve seats before creating the booking; restore them if creation fails.
      const booking = await Booking.create({
        user: req.user.userId,
        event: event._id,
        quantity,
        totalPrice: event.price * quantity,
      });
      return res
        .status(201)
        .json({ success: true, booking: await booking.populate("event") });
    } catch (error) {
      await Event.updateOne(
        { _id: event._id },
        { $inc: { bookedSeats: -quantity } },
      );
      throw error;
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not complete booking" });
  }
};

const listMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
      .populate("event")
      .sort({ createdAt: -1 });
    return res.json({ success: true, booking : bookings });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not load bookings" });
  }
};

const cancelBooking = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return res
      .status(400)
      .json({ success: false, message: "Invalid booking id" });
  try {
    // Match both booking ID and user ID so one user cannot cancel another's booking.
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.userId,
    }).populate("event");
    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    if (booking.status !== "confirmed")
      return res
        .status(409)
        .json({ success: false, message: "This booking is already cancelled" });
    if (!booking.event || booking.event.date <= new Date())
      return res
        .status(409)
        .json({
          success: false,
          message: "Bookings cannot be cancelled after the event starts",
        });
    const cancelled = await Booking.findOneAndUpdate(
      { _id: booking._id, user: req.user.userId, status: "confirmed" },
      { $set: { status: "cancelled" } },
      { returnDocument: "after" },
    );
    if (!cancelled)
      return res
        .status(409)
        .json({ success: false, message: "This booking is already cancelled" });
    // Return the reserved seats after successfully marking the booking cancelled.
    await Event.updateOne(
      { _id: booking.event._id },
      { $inc: { bookedSeats: -booking.quantity } },
    );
    return res.json({
      success: true,
      booking: cancelled,
      message: "Booking cancelled",
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Could not cancel booking" });
  }
};

module.exports = { createBooking, listMyBookings, cancelBooking };
