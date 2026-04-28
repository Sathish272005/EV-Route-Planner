# ⚡ EV Route Planner

A full-stack web application for electric vehicle trip planning with charging station discovery, battery estimation, and route history.

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18 + Vite + Tailwind CSS          |
| Backend    | Node.js + Express                       |
| Database   | MongoDB (Mongoose)                      |
| Auth       | JWT + bcrypt                            |
| Maps       | Leaflet.js + OpenStreetMap              |
| Fonts      | Space Grotesk + Space Mono              |

---

## Project Structure

```
ev-route-planner/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register / Login
│   │   ├── routeController.js     # Calculate & save routes
│   │   └── stationController.js   # CRUD charging stations
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT protect middleware
│   ├── models/
│   │   ├── User.js                # User schema
│   │   ├── Route.js               # Route schema
│   │   └── ChargingStation.js     # Station schema (geospatial)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── routeRoutes.js
│   │   └── stationRoutes.js
│   ├── utils/
│   │   └── seedStations.js        # Seed 20 sample stations
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChargingStationList.jsx
│   │   │   ├── MapComponent.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── RouteForm.jsx
│   │   │   ├── RouteHistory.jsx
│   │   │   └── RouteResult.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── RoutePlanner.jsx
│   │   │   ├── SavedRoutes.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance + interceptors
│   │   │   └── routeService.js    # Route calculation helpers
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # Tailwind + custom theme
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

**backend/.env**
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/ev-route-planner
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
NODE_ENV=development
```

**frontend/.env**
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=EV Route Planner
```

### 3. Seed Sample Data

```bash
cd backend
npm run seed
```

This inserts 20 charging stations across major Indian cities.

### 4. Run Development Servers

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

---

## API Endpoints

### Auth
| Method | Endpoint              | Description     |
|--------|-----------------------|-----------------|
| POST   | /api/auth/register    | Create account  |
| POST   | /api/auth/login       | Login           |

### Routes
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| POST   | /api/routes/calculate | Calculate route     |
| GET    | /api/routes/history   | User route history  |
| GET    | /api/routes/:id       | Single route        |
| DELETE | /api/routes/:id       | Delete route        |

### Charging Stations
| Method | Endpoint                | Description            |
|--------|-------------------------|------------------------|
| GET    | /api/stations/nearby    | Geospatial search      |
| GET    | /api/stations/route     | Stations along route   |
| POST   | /api/stations/add       | Add station (admin)    |
| PUT    | /api/stations/update/:id| Update station (admin) |
| DELETE | /api/stations/delete/:id| Delete station (admin) |

---

## Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy /dist to Vercel
```

### Backend → Render
1. Push to GitHub
2. Create new Web Service on Render
3. Set environment variables
4. Build command: `npm install`
5. Start command: `npm start`

### Database → MongoDB Atlas
1. Create free M0 cluster
2. Whitelist 0.0.0.0/0 for Render
3. Copy connection string to `MONGODB_URI`

---

## Features

- 🔐 JWT authentication with bcrypt password hashing
- 🗺️ Interactive Leaflet map with route polylines
- ⚡ Real-time battery consumption calculator (Haversine distance)
- 🔌 MongoDB geospatial queries for nearby charging stations
- 📊 Route history with per-trip stats
- 🛡️ Admin panel for station management
- 📱 Responsive — works on mobile and desktop
- 🌙 Dark glassmorphism UI with Space Grotesk typography
