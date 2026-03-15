const mongoose = require("mongoose");
const Counter = require("./counter");

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, unique: true }, // Auto-generated Booking ID

    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    service: { type: String, required: true }, // Could be service name or ObjectId

    scheduledDate: { type: Date, required: true },
    scheduledTime: { type: String, required: true },

    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
    },

    // ✅ Updated enum values (includes "normal")
    priority: {
      type: String,
      enum: ["normal", "low", "medium", "high", "urgent"],
      default: "normal",
    },

    pricing: {
      basePrice: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      totalAmount: { type: Number, required: true },
    },

    payment: {
      method: {
        type: String,
        enum: ["cash", "card", "wallet", "upi"],
        required: true,
      },
      status: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending",
      },
    },

    notes: { customer: String },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Auto-generate booking ID (SWF000001, etc.)
bookingSchema.pre("save", async function (next) {
  if (!this.bookingId) {
    const counter = await Counter.findOneAndUpdate(
      { name: "bookingId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.bookingId = `SWF${String(counter.seq).padStart(6, "0")}`;
  }
  next();
});

module.exports =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
