// Stores event details, ticket capacity, and booked-seat totals.
const mongoose = require("mongoose");

// Schema for public event details and current ticket inventory.
const eventSchema = new mongoose.Schema(
  {
    eventCode: {
      // Unique identifier that can also be used in event search.
      type: String,
      unique : true
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    venue: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum : ["concert","conference","sports","theatre"],
      required: true,
      trim: true,
    },
    date: {
      // Calendar date and local start time are stored separately.
      type: Date,
      required: true,
    },
    time : {
      type : String,
      required : true
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    seats : {
      // Total venue capacity for this event.
      type : Number,
      min : 1
    },
    bookedSeats : {
      // Number of seats currently reserved by confirmed bookings.
      type : Number,
      default : 0
    },
    booking :[{
      type : mongoose.Schema.Types.ObjectId,
      ref : "Booking"
  }]
  },
  { timestamps: true },
);

module.exports = mongoose.models.Event || mongoose.model("Event", eventSchema);
