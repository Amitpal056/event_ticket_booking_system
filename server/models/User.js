// Stores account credentials and the role used for protected admin actions.
const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role : {
      // Admin role gates event management; new accounts are regular users.
      type : String,
      enum : ["user","admin"],
      default : "user"
    }
  },
  { timestamps: true },
);

module.exports = mongoose.model.Users || mongoose.model("Users", userSchema);
