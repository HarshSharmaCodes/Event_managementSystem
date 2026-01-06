import express from "express";
import Membership from "../models/Membership.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * ADD MEMBERSHIP
 */
router.post("/membership", protect, isAdmin, async (req, res) => {
  try {
    const { membershipNumber, duration } = req.body;

    if (!membershipNumber) {
      return res.status(400).json({ message: "Membership number required" });
    }

    let months = 6;
    if (duration === "1_year") months = 12;
    if (duration === "2_years") months = 24;

    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + months);

    const membership = await Membership.create({
      membershipNumber,
      duration,
      endDate,
    });

    res.json({ message: "Membership added", membership });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * UPDATE / EXTEND MEMBERSHIP
 */
router.put("/membership/:number", protect, isAdmin, async (req, res) => {
  try {
    const { duration } = req.body;

    let months = 6;
    if (duration === "1_year") months = 12;
    if (duration === "2_years") months = 24;

    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + months);

    const membership = await Membership.findOneAndUpdate(
      { membershipNumber: req.params.number },
      { duration, endDate, status: "active" },
      { new: true }
    );

    if (!membership) {
      return res.status(404).json({ message: "Membership not found" });
    }

    res.json({ message: "Membership updated", membership });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * CANCEL MEMBERSHIP
 */
router.put("/membership/cancel/:number", protect, isAdmin, async (req, res) => {
  try {
    const membership = await Membership.findOneAndUpdate(
      { membershipNumber: req.params.number },
      { status: "cancelled" },
      { new: true }
    );

    if (!membership) {
      return res.status(404).json({ message: "Membership not found" });
    }

    res.json({ message: "Membership cancelled", membership });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
