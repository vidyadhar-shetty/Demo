const mongoose = require("mongoose");

/**
 * Device schema representing a network device to be managed via SNMP.
 */
const deviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Device name is required"],
    trim: true,
  },
  ip: {
    type: String,
    required: [true, "IP address is required"],
    trim: true,
  },
  port: {
    type: Number,
    default: 161,
  },
  community: {
    type: String,
    default: "public",
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Device", deviceSchema);
