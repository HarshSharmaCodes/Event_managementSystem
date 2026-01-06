import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema({
  membershipNumber: {
    type: String,
    required: true,
    unique: true,
  },

  duration: {
    type: String,
    enum: ["6_months", "1_year", "2_years"],
    default: "6_months",
  },

  startDate: {
    type: Date,
    default: Date.now,
  },

  endDate: {
    type: Date,
    required: true,
  },

  status: {
    type: String,
    enum: ["active", "cancelled"],
    default: "active",
  },
});

export default mongoose.model("Membership", membershipSchema);
