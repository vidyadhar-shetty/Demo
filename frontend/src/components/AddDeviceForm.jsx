import { useState } from "react";

/**
 * Form component to add a new network device.
 */
const AddDeviceForm = ({ onDeviceAdded }) => {
  const [name, setName] = useState("");
  const [ip, setIp] = useState("");
  const [community, setCommunity] = useState("public");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !ip.trim()) {
      setError("Name and IP address are required.");
      return;
    }

    setLoading(true);
    try {
      await onDeviceAdded({ name: name.trim(), ip: ip.trim(), community: community.trim() });
      // Reset form on success
      setName("");
      setIp("");
      setCommunity("public");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add device.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-device-form">
      <h2>Add New Device</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Device Name</label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Router-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="ip">IP Address</label>
          <input
            id="ip"
            type="text"
            placeholder="e.g. 192.168.1.1"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="community">Community String</label>
          <input
            id="community"
            type="text"
            placeholder="e.g. public"
            value={community}
            onChange={(e) => setCommunity(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Device"}
        </button>
      </form>
    </div>
  );
};

export default AddDeviceForm;
