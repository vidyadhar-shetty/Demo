import { useState } from "react";
import { fetchSnmpData } from "../services/api";

/**
 * Card component displaying a single device with SNMP fetch capability.
 */
const DeviceCard = ({ device }) => {
  const [snmpData, setSnmpData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetchSnmp = async () => {
    setLoading(true);
    setError("");
    setSnmpData(null);

    try {
      const data = await fetchSnmpData(device._id);
      setSnmpData(data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch SNMP data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="device-card">
      <div className="device-info">
        <h3>{device.name}</h3>
        <p>
          <strong>IP:</strong> {device.ip}
        </p>
        <p>
          <strong>Port:</strong> {device.port}
        </p>
        <p>
          <strong>Community:</strong> {device.community}
        </p>
      </div>

      <button onClick={handleFetchSnmp} disabled={loading}>
        {loading ? "Fetching..." : "Fetch SNMP"}
      </button>

      {error && <p className="error-message">{error}</p>}

      {snmpData && (
        <div className="snmp-data">
          <h4>SNMP Data</h4>
          <p>
            <strong>sysName:</strong> {snmpData.sysName}
          </p>
          <p>
            <strong>sysUpTime:</strong> {snmpData.sysUpTime}
          </p>
        </div>
      )}
    </div>
  );
};

export default DeviceCard;
