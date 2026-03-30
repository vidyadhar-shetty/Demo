import axios from "axios";

// Base URL for the backend API (configurable via environment variable)
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

/**
 * Fetch all devices from the backend.
 */
export const getDevices = async () => {
  const response = await api.get("/devices");
  return response.data;
};

/**
 * Add a new device.
 * @param {Object} deviceData - { name, ip, community }
 */
export const addDevice = async (deviceData) => {
  const response = await api.post("/devices", deviceData);
  return response.data;
};

/**
 * Fetch SNMP data for a specific device.
 * @param {string} deviceId - MongoDB ObjectId of the device
 */
export const fetchSnmpData = async (deviceId) => {
  const response = await api.get(`/devices/${deviceId}/snmp`);
  return response.data;
};

export default api;
