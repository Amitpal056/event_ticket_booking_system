// Records the user's ticket quantity, total price, and cancellation status.
const mongoose = require("mongoose");

// Schema for a user's ticket reservation and its current status.
const bookingSchema = new mongoose.Schema(
  {
    user: {
      // Identifies the user who owns this booking.
      type: String,
      required: true
    },
    event: {
      // Reference lets booking history load the associated event details.
      type: mongoose.Schema.Types.ObjectId,
      ref : "Event",
      required: true,
    },
    quantity: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed",
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
