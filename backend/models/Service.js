const mongoose = require("mongoose")

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "AC Repairing",
        "Tutor",
        "Grocery delivery",
        "Catering Service",
        "Electrician",
        "Mechanics",
        "Plumber",
        "Cleaner",
        "Carpenter",
        "Medicine Shop",
        "Painter",
        "Dry-Cleaning",
      ],
    },
    description: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: true,
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    priceType: {
      type: String,
      enum: ["fixed", "hourly", "per_item"],
      default: "fixed",
    },
    duration: {
      type: Number, // in minutes
      required: true,
    },
    availability: {
      days: [
        {
          type: String,
          enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
        },
      ],
      hours: {
        start: String, // "09:00"
        end: String, // "18:00"
      },
    },
    serviceArea: {
      cities: [String],
      radius: Number, // in kilometers
    },
    requirements: [String],
    features: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
    rating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    providers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("Service", serviceSchema)
