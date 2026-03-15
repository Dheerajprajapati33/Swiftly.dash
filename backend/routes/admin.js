const express = require("express")
const { body, validationResult, query } = require("express-validator")
const User = require("../models/User")
const Service = require("../models/Service")
const Booking = require("../models/Booking")
const { adminAuth } = require("../middleware/auth")

const router = express.Router()

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard statistics
// @access  Private (Admin)
router.get("/dashboard", adminAuth, async (req, res) => {
  try {
    // Get user statistics
    const totalUsers = await User.countDocuments({ role: "user" })
    const totalProviders = await User.countDocuments({ role: "service_provider" })
    const newUsersThisMonth = await User.countDocuments({
      role: "user",
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) },
    })

    // Get booking statistics
    const totalBookings = await Booking.countDocuments()
    const completedBookings = await Booking.countDocuments({ status: "completed" })
    const pendingBookings = await Booking.countDocuments({ status: "pending" })
    const cancelledBookings = await Booking.countDocuments({ status: "cancelled" })

    // Get revenue statistics
    const totalRevenue = await Booking.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$pricing.totalAmount" } } },
    ])

    const monthlyRevenue = await Booking.aggregate([
      {
        $match: {
          status: "completed",
          createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) },
        },
      },
      { $group: { _id: null, total: { $sum: "$pricing.totalAmount" } } },
    ])

    // Get service statistics
    const totalServices = await Service.countDocuments({ isActive: true })
    const popularServices = await Booking.aggregate([
      {
        $lookup: {
          from: "services",
          localField: "service",
          foreignField: "_id",
          as: "serviceInfo",
        },
      },
      { $unwind: "$serviceInfo" },
      {
        $group: {
          _id: "$serviceInfo.name",
          count: { $sum: 1 },
          revenue: { $sum: "$pricing.totalAmount" },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ])

    res.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          providers: totalProviders,
          newThisMonth: newUsersThisMonth,
        },
        bookings: {
          total: totalBookings,
          completed: completedBookings,
          pending: pendingBookings,
          cancelled: cancelledBookings,
        },
        revenue: {
          total: totalRevenue[0]?.total || 0,
          thisMonth: monthlyRevenue[0]?.total || 0,
        },
        services: {
          total: totalServices,
          popular: popularServices,
        },
      },
    })
  } catch (error) {
    console.error("Admin dashboard error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

// @route   GET /api/admin/users
// @desc    Get all users with pagination
// @access  Private (Admin)
router.get(
  "/users",
  adminAuth,
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("role").optional().isIn(["user", "service_provider"]),
    query("search").optional().isString(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const { page = 1, limit = 20, role, search } = req.query
      const skip = (page - 1) * limit

      // Build filter
      const filter = { role: { $ne: "admin" } }
      if (role) {
        filter.role = role
      }
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { mobile: { $regex: search, $options: "i" } },
        ]
      }

      const users = await User.find(filter)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number.parseInt(limit))

      const total = await User.countDocuments(filter)

      res.json({
        success: true,
        data: {
          users,
          pagination: {
            current: Number.parseInt(page),
            pages: Math.ceil(total / limit),
            total,
            hasNext: skip + users.length < total,
            hasPrev: page > 1,
          },
        },
      })
    } catch (error) {
      console.error("Get users error:", error)
      res.status(500).json({
        success: false,
        message: "Server error",
      })
    }
  },
)

// @route   GET /api/admin/bookings
// @desc    Get all bookings with pagination
// @access  Private (Admin)
router.get(
  "/bookings",
  adminAuth,
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("status").optional().isString(),
    query("search").optional().isString(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const { page = 1, limit = 20, status, search } = req.query
      const skip = (page - 1) * limit

      // Build filter
      const filter = {}
      if (status) {
        filter.status = status
      }
      if (search) {
        filter.bookingId = { $regex: search, $options: "i" }
      }

      const bookings = await Booking.find(filter)
        .populate("user", "name email mobile")
        .populate("service", "name category")
        .populate("serviceProvider", "name mobile")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number.parseInt(limit))

      const total = await Booking.countDocuments(filter)

      res.json({
        success: true,
        data: {
          bookings,
          pagination: {
            current: Number.parseInt(page),
            pages: Math.ceil(total / limit),
            total,
            hasNext: skip + bookings.length < total,
            hasPrev: page > 1,
          },
        },
      })
    } catch (error) {
      console.error("Get bookings error:", error)
      res.status(500).json({
        success: false,
        message: "Server error",
      })
    }
  },
)

// @route   PUT /api/admin/users/:id/status
// @desc    Update user status (activate/deactivate)
// @access  Private (Admin)
router.put(
  "/users/:id/status",
  adminAuth,
  [body("isActive").isBoolean().withMessage("isActive must be a boolean")],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const { isActive } = req.body

      const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true }).select("-password")

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        })
      }

      res.json({
        success: true,
        message: `User ${isActive ? "activated" : "deactivated"} successfully`,
        data: { user },
      })
    } catch (error) {
      console.error("Update user status error:", error)
      res.status(500).json({
        success: false,
        message: "Server error",
      })
    }
  },
)

module.exports = router
