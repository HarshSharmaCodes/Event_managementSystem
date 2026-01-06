import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["admin", "vendor", "user"],
    required: true,
  },

  category: {
    type: String, // catering, florist, decoration, lighting
  },

  membershipId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Membership",
  },
}, { timestamps: true });

export default mongoose.model("User", userSchema);
