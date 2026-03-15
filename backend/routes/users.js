const express = require("express");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");
const Booking = require("../models/Booking");
const { auth } = require("../middleware/auth");

const router = express.Router();

// ==========================================
// @route   GET /api/users/dashboard
// @desc    Get user dashboard data
// @access  Private
// ==========================================
router.get("/dashboard", auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Get recent bookings
    const recentBookings = await Booking.find({ user: userId })
      .populate("service", "name category icon")
      .sort({ createdAt: -1 })
      .limit(5);

    // Booking statistics
    const bookingStats = await Booking.aggregate([
      { $match: { user: userId } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // Total spent
    const totalSpent = await Booking.aggregate([
      { $match: { user: userId, status: "completed" } },
      { $group: { _id: null, total: { $sum: "$pricing.totalAmount" } } },
    ]);

    res.json({
      success: true,
      data: {
        user: req.user,
        recentBookings,
        stats: {
          bookings: bookingStats,
          totalSpent: totalSpent[0]?.total || 0,
          loyaltyPoints: req.user.loyaltyPoints,
          walletBalance: req.user.wallet.balance,
        },
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ==========================================
// @route   PUT /api/users/address
// @desc    Update user address
// @access  Private
// ==========================================
router.put(
  "/address",
  auth,
  [
    body("street").notEmpty().withMessage("Street is required"),
    body("city").notEmpty().withMessage("City is required"),
    body("state").notEmpty().withMessage("State is required"),
    body("zipCode").notEmpty().withMessage("Zip code is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: { address: req.body } },
        { new: true }
      ).select("-password");

      res.json({ success: true, message: "Address updated successfully", data: { user } });
    } catch (error) {
      console.error("Address update error:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// ==========================================
// @route   POST /api/users/wallet/add-money
// @desc    Add money to wallet
// @access  Private
// ==========================================
router.post(
  "/wallet/add-money",
  auth,
  [body("amount").isNumeric().isFloat({ min: 1 }).withMessage("Amount must be a positive number")],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { amount } = req.body;
      const user = await User.findById(req.user._id);

      user.wallet.balance += Number(amount);
      user.wallet.transactions.push({
        type: "credit",
        amount: Number(amount),
        description: "Money added to wallet",
      });

      await user.save();

      res.json({
        success: true,
        message: "Money added to wallet successfully",
        data: { walletBalance: user.wallet.balance },
      });
    } catch (error) {
      console.error("Add money error:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

// ==========================================
// @route   GET /api/users/wallet/transactions
// @desc    Get wallet transaction history
// @access  Private
// ==========================================
router.get("/wallet/transactions", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("wallet.transactions");

    res.json({
      success: true,
      data: {
        transactions: user.wallet.transactions.sort((a, b) => new Date(b.date) - new Date(a.date)),
      },
    });
  } catch (error) {
    console.error("Get transactions error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
