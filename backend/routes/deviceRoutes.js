const express = require("express");
const router = express.Router();
const {
  addDevice,
  getDevices,
  getSnmpData,
} = require("../controllers/deviceController");

// POST /api/devices - Add a new device
router.post("/", addDevice);

// GET /api/devices - List all devices
router.get("/", getDevices);

// GET /api/devices/:id/snmp - Fetch SNMP data for a device
router.get("/:id/snmp", getSnmpData);

module.exports = router;
