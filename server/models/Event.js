const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    eventCode: {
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
      type : Number,
      min : 1
    },
    bookedSeats : {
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
