const express = require("express");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");
const { auth } = require("../middleware/auth");

const router = express.Router();

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ==========================================
// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
// ==========================================
router.post(
  "/register",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
    body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
    body("mobile").isMobilePhone().withMessage("Please provide a valid mobile number"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("role").optional().isIn(["user", "service_provider", "admin"]).withMessage("Invalid role"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { name, email, mobile, password, role = "user" } = req.body;

      // Check existing user
      const existingUser = await User.findOne({ $or: [{ email }, { mobile }] });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User already exists with this email or mobile number",
        });
      }

      const user = new User({ name, email, mobile, password, role });
      await user.save();

      const token = generateToken(user._id);

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            role: user.role,
          },
          token,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ success: false, message: "Server error during registration" });
    }
  }
);

// ==========================================
// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
// ==========================================
router.post(
  "/login",
  [
    body("identifier").notEmpty().withMessage("Email or mobile is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { identifier, password } = req.body;
      const user = await User.findOne({ $or: [{ email: identifier }, { mobile: identifier }] });

      if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });
      if (!user.isActive)
        return res.status(403).json({ success: false, message: "Account is deactivated" });

      const isMatch = await user.comparePassword(password);
      if (!isMatch)
        return res.status(400).json({ success: false, message: "Invalid credentials" });

      const token = generateToken(user._id);

      res.json({
        success: true,
        message: "Login successful",
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            role: user.role,
            avatar: user.avatar,
            loyaltyPoints: user.loyaltyPoints,
            wallet: user.wallet,
          },
          token,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "Server error during login" });
    }
  }
);

// ==========================================
// @route   GET /api/auth/me
// @desc    Get logged-in user
// @access  Private
// ==========================================
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json({ success: true, data: { user } });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ==========================================
// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
// ==========================================
router.put(
  "/profile",
  auth,
  [
    body("name").optional().trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
    body("email").optional().isEmail().normalizeEmail().withMessage("Please provide a valid email"),
    body("mobile").optional().isMobilePhone().withMessage("Please provide a valid mobile number"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const updates = req.body;
      const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true }).select("-password");

      res.json({ success: true, message: "Profile updated successfully", data: { user } });
    } catch (error) {
      console.error("Profile update error:", error);
      res.status(500).json({ success: false, message: "Server error during profile update" });
    }
  }
);

// ==========================================
// @route   POST /api/auth/change-password
// @desc    Change password
// @access  Private
// ==========================================
router.post(
  "/change-password",
  auth,
  [
    body("currentPassword").notEmpty().withMessage("Current password is required"),
    body("newPassword").isLength({ min: 6 }).withMessage("New password must be at least 6 characters"),
  ],
  async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const user = await User.findById(req.user._id);

      const isMatch = await user.comparePassword(currentPassword);
      if (!isMatch)
        return res.status(400).json({ success: false, message: "Current password is incorrect" });

      user.password = newPassword;
      await user.save();

      res.json({ success: true, message: "Password changed successfully" });
    } catch (error) {
      console.error("Password change error:", error);
      res.status(500).json({ success: false, message: "Server error during password change" });
    }
  }
);

// ==========================================
// @route   POST /api/auth/logout
// @desc    Logout user (client-side handled)
// @access  Private
// ==========================================
router.post("/logout", auth, (req, res) => {
  res.json({ success: true, message: "Logged out successfully" });
});

module.exports = router;
