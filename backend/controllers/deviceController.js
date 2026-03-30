const Device = require("../models/Device");
const { fetchSnmpData } = require("../services/snmpService");

/**
 * Add a new device to the database.
 * POST /api/devices
 */
const addDevice = async (req, res) => {
  try {
    const { name, ip, port, community } = req.body;

    if (!name || !ip) {
      return res.status(400).json({ error: "Name and IP are required" });
    }

    const device = await Device.create({ name, ip, port, community });
    res.status(201).json(device);
  } catch (error) {
    console.error("Error adding device:", error.message);
    res.status(500).json({ error: "Failed to add device" });
  }
};

/**
 * Get all devices from the database.
 * GET /api/devices
 */
const getDevices = async (req, res) => {
  try {
    const devices = await Device.find().sort({ createdAt: -1 });
    res.json(devices);
  } catch (error) {
    console.error("Error fetching devices:", error.message);
    res.status(500).json({ error: "Failed to fetch devices" });
  }
};

/**
 * Fetch SNMP data for a specific device.
 * GET /api/devices/:id/snmp
 */
const getSnmpData = async (req, res) => {
  try {
    const device = await Device.findById(req.params.id);

    if (!device) {
      return res.status(404).json({ error: "Device not found" });
    }

    const snmpData = await fetchSnmpData(
      device.ip,
      device.community,
      device.port
    );

    res.json({
      device: device.name,
      ip: device.ip,
      ...snmpData,
    });
  } catch (error) {
    console.error("Error fetching SNMP data:", error.message);
    res.status(500).json({ error: `Failed to fetch SNMP data: ${error.message}` });
  }
};

module.exports = { addDevice, getDevices, getSnmpData };
