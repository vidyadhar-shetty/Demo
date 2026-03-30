import { useState, useEffect } from "react";
import { getDevices, addDevice } from "../services/api";
import AddDeviceForm from "../components/AddDeviceForm";
import DeviceCard from "../components/DeviceCard";

/**
 * Main page displaying the device list and add-device form.
 */
const DeviceList = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch devices on initial load
  const loadDevices = async () => {
    try {
      setLoading(true);
      const data = await getDevices();
      setDevices(data);
      setError("");
    } catch (err) {
      setError("Failed to load devices. Is the backend running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDevices();
  }, []);

  // Handle adding a new device and refreshing the list
  const handleDeviceAdded = async (deviceData) => {
    await addDevice(deviceData);
    await loadDevices();
  };

  return (
    <div className="device-list-page">
      <AddDeviceForm onDeviceAdded={handleDeviceAdded} />

      <h2>Devices</h2>

      {loading && <p>Loading devices...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && devices.length === 0 && (
        <p className="no-devices">No devices found. Add one above.</p>
      )}

      <div className="device-grid">
        {devices.map((device) => (
          <DeviceCard key={device._id} device={device} />
        ))}
      </div>
    </div>
  );
};

export default DeviceList;
