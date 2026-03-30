# Network Management System (NMS) - Phase 1 MVP

A production-ready Network Management System built with Node.js, React, MongoDB, and SNMP.

## Folder Structure

```
nms/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection setup
│   ├── controllers/
│   │   └── deviceController.js # Request handlers for device operations
│   ├── models/
│   │   └── Device.js           # Mongoose schema for network devices
│   ├── routes/
│   │   └── deviceRoutes.js     # Express route definitions
│   ├── services/
│   │   └── snmpService.js      # SNMP polling service using net-snmp
│   ├── app.js                  # Express app configuration
│   ├── server.js               # Server entry point
│   ├── package.json
│   └── .env.example            # Environment variable template
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddDeviceForm.jsx  # Form to add new devices
│   │   │   └── DeviceCard.jsx     # Device display with SNMP fetch
│   │   ├── pages/
│   │   │   └── DeviceList.jsx     # Main device list page
│   │   ├── services/
│   │   │   └── api.js             # Axios API client
│   │   ├── App.jsx                # Root React component
│   │   └── App.css                # Application styles
│   ├── .env                       # Frontend environment config
│   └── package.json
└── README.md
```

## Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (v6 or higher) running locally or a MongoDB Atlas connection string
- **npm** (comes with Node.js)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd nms
```

### 2. MongoDB Setup

#### Option A: Local MongoDB
Make sure MongoDB is running locally on the default port (27017):
```bash
# On macOS (with Homebrew)
brew services start mongodb-community

# On Ubuntu/Debian
sudo systemctl start mongod

# On Windows
net start MongoDB
```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Get your connection string
3. Set the `MONGO_URI` environment variable in `backend/.env`

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file (optional - defaults work for local MongoDB)
cp .env.example .env
# Edit .env if needed (e.g., change MONGO_URI for Atlas)

# Start the backend server
npm run dev
```

The backend will run on **http://localhost:5000**.

#### API Endpoints

| Method | Endpoint                 | Description                    |
|--------|--------------------------|--------------------------------|
| GET    | `/`                      | Health check                   |
| POST   | `/api/devices`           | Add a new device               |
| GET    | `/api/devices`           | List all devices               |
| GET    | `/api/devices/:id/snmp`  | Fetch SNMP data for a device   |

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on **http://localhost:5173**.

## Usage

1. Open the frontend at `http://localhost:5173`
2. Fill in the **Add New Device** form with:
   - **Device Name**: A friendly name (e.g., "Router-1")
   - **IP Address**: The device's IP (e.g., "192.168.1.1")
   - **Community String**: SNMP community (default: "public")
3. Click **Add Device**
4. Click **Fetch SNMP** on any device card to retrieve:
   - **sysName**: The device's system name
   - **sysUpTime**: How long the device has been running

## Tech Stack

- **Backend**: Node.js, Express, Mongoose, net-snmp
- **Frontend**: React (Vite), Axios
- **Database**: MongoDB
- **SNMP**: net-snmp library for SNMP v1/v2c polling
