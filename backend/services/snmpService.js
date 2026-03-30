const snmp = require("net-snmp");

// OIDs for common system information
const OID_SYS_NAME = "1.3.6.1.2.1.1.5.0";
const OID_SYS_UPTIME = "1.3.6.1.2.1.1.3.0";

/**
 * Fetch SNMP data (sysName, sysUpTime) from a network device.
 * @param {string} ip - Device IP address
 * @param {string} community - SNMP community string (default: "public")
 * @param {number} port - SNMP port (default: 161)
 * @returns {Promise<Object>} - Object containing sysName and sysUpTime
 */
const fetchSnmpData = (ip, community = "public", port = 161) => {
  return new Promise((resolve, reject) => {
    const session = snmp.createSession(ip, community, { port });

    const oids = [OID_SYS_NAME, OID_SYS_UPTIME];

    session.get(oids, (error, varbinds) => {
      if (error) {
        session.close();
        return reject(new Error(`SNMP request failed: ${error.message}`));
      }

      const result = {};

      for (const varbind of varbinds) {
        if (snmp.isVarbindError(varbind)) {
          session.close();
          return reject(
            new Error(`SNMP varbind error: ${snmp.varbindError(varbind)}`)
          );
        }

        if (varbind.oid === OID_SYS_NAME) {
          result.sysName = varbind.value.toString();
        } else if (varbind.oid === OID_SYS_UPTIME) {
          result.sysUpTime = varbind.value.toString();
        }
      }

      session.close();
      resolve(result);
    });
  });
};

module.exports = { fetchSnmpData };
