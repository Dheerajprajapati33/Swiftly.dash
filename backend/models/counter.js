const mongoose = require("mongoose");

const counterSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  seq: { type: Number, default: 0 },
});

// Prevent OverwriteModelError when nodemon restarts
module.exports =
  mongoose.models.Counter || mongoose.model("Counter", counterSchema);
