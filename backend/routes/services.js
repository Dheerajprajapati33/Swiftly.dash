const express = require("express")
const { body, validationResult, query } = require("express-validator")
const Service = require("../models/Service")
const Review = require("../models/Review")
const { auth, adminAuth } = require("../middleware/auth")


const router = express.Router()

// @route   GET /api/services
// @desc    Get all services with filtering and pagination
// @access  Public
router.get(
  "/",
  [
    query("category").optional().isString(),
    query("city").optional().isString(),
    query("search").optional().isString(),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 50 }),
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

      const { category, city, search, page = 1, limit = 12 } = req.query
      const skip = (page - 1) * limit

      // Build filter query
      const filter = { isActive: true }

      if (category) {
        filter.category = category
      }

      if (city) {
        filter["serviceArea.cities"] = { $in: [city] }
      }

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
        ]
      }

      // Get services with pagination
      const services = await Service.find(filter)
        .populate("providers", "name avatar rating")
        .sort({ "rating.average": -1, createdAt: -1 })
        .skip(skip)
        .limit(Number.parseInt(limit))

      // Get total count for pagination
      const total = await Service.countDocuments(filter)

      res.json({
        success: true,
        data: {
          services,
          pagination: {
            current: Number.parseInt(page),
            pages: Math.ceil(total / limit),
            total,
            hasNext: skip + services.length < total,
            hasPrev: page > 1,
          },
        },
      })
    } catch (error) {
      console.error("Get services error:", error)
      res.status(500).json({
        success: false,
        message: "Server error",
      })
    }
  },
)

// @route   GET /api/services/categories
// @desc    Get all service categories
// @access  Public
router.get("/categories", async (req, res) => {
  try {
    const categories = [
      { name: "AC Repairing", icon: "wind", color: "blue" },
      { name: "Tutor", icon: "book-open", color: "green" },
      { name: "Grocery delivery", icon: "shopping-cart", color: "orange" },
      { name: "Catering Service", icon: "utensils", color: "red" },
      { name: "Electrician", icon: "zap", color: "yellow" },
      { name: "Mechanics", icon: "settings", color: "gray" },
      { name: "Plumber", icon: "wrench", color: "blue" },
      { name: "Cleaner", icon: "sparkles", color: "purple" },
      { name: "Carpenter", icon: "hammer", color: "brown" },
      { name: "Medicine Shop", icon: "pill", color: "pink" },
      { name: "Painter", icon: "palette", color: "indigo" },
      { name: "Dry-Cleaning", icon: "shirt", color: "teal" },
    ]

    res.json({
      success: true,
      data: { categories },
    })
  } catch (error) {
    console.error("Get categories error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

// @route   GET /api/services/:id
// @desc    Get single service by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate("providers", "name avatar rating")

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      })
    }

    // Get recent reviews for this service
    const reviews = await Review.find({ service: service._id })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 })
      .limit(10)

    res.json({
      success: true,
      data: {
        service,
        reviews,
      },
    })
  } catch (error) {
    console.error("Get service error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

// @route   POST /api/services
// @desc    Create new service (Admin only)
// @access  Private (Admin)
router.post(
  "/",
  adminAuth,
  [
    body("name").trim().notEmpty().withMessage("Service name is required"),
    body("category").notEmpty().withMessage("Category is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("basePrice").isNumeric().isFloat({ min: 0 }).withMessage("Base price must be a positive number"),
    body("duration").isInt({ min: 1 }).withMessage("Duration must be a positive integer"),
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

      const service = new Service(req.body)
      await service.save()

      res.status(201).json({
        success: true,
        message: "Service created successfully",
        data: { service },
      })
    } catch (error) {
      console.error("Create service error:", error)
      res.status(500).json({
        success: false,
        message: "Server error",
      })
    }
  },
)

// @route   PUT /api/services/:id
// @desc    Update service (Admin only)
// @access  Private (Admin)
router.put("/:id", adminAuth, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true },
    )

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      })
    }

    res.json({
      success: true,
      message: "Service updated successfully",
      data: { service },
    })
  } catch (error) {
    console.error("Update service error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

// @route   DELETE /api/services/:id
// @desc    Delete service (Admin only)
// @access  Private (Admin)
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true })

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      })
    }

    res.json({
      success: true,
      message: "Service deactivated successfully",
    })
  } catch (error) {
    console.error("Delete service error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

// @route   POST /api/services/:id/reviews
// @desc    Add review for a service
// @access  Private
router.post(
  "/:id/reviews",
  auth,
  [
    body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
    body("review").trim().notEmpty().withMessage("Review text is required"),
    body("bookingId").notEmpty().withMessage("Booking ID is required"),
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

      const { rating, review, bookingId, serviceProvider } = req.body
      const serviceId = req.params.id

      // Check if service exists
      const service = await Service.findById(serviceId)
      if (!service) {
        return res.status(404).json({
          success: false,
          message: "Service not found",
        })
      }

      // Create review
      const newReview = new Review({
        user: req.user._id,
        service: serviceId,
        booking: bookingId,
        serviceProvider,
        rating,
        review,
      })

      await newReview.save()

      // Update service rating
      const reviews = await Review.find({ service: serviceId })
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

      service.rating.average = Math.round(avgRating * 10) / 10
      service.rating.count = reviews.length
      await service.save()

      res.status(201).json({
        success: true,
        message: "Review added successfully",
        data: { review: newReview },
      })
    } catch (error) {
      console.error("Add review error:", error)
      res.status(500).json({
        success: false,
        message: "Server error",
      })
    }
  },
)

// @route   GET /api/services/search/suggestions
// @desc    Get search suggestions
// @access  Public
router.get("/search/suggestions", [query("q").notEmpty().withMessage("Query is required")], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      })
    }

    const { q } = req.query

    const suggestions = await Service.find({
      $or: [{ name: { $regex: q, $options: "i" } }, { category: { $regex: q, $options: "i" } }],
      isActive: true,
    })
      .select("name category")
      .limit(10)

    res.json({
      success: true,
      data: { suggestions },
    })
  } catch (error) {
    console.error("Search suggestions error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

module.exports = router
