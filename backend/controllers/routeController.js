const Route = require('../models/Route');
const ChargingStation = require('../models/ChargingStation');

// Haversine formula for distance calculation
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Generate simple route waypoints between two points
const generateRouteCoordinates = (startLat, startLon, endLat, endLon, steps = 20) => {
  const coords = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Add slight curve for visual interest
    const curveLat = (Math.sin(t * Math.PI) * 0.05) * (Math.random() - 0.5);
    const curveLon = (Math.sin(t * Math.PI) * 0.05) * (Math.random() - 0.5);
    coords.push({
      lat: startLat + (endLat - startLat) * t + curveLat,
      lon: startLon + (endLon - startLon) * t + curveLon
    });
  }
  return coords;
};

// Find charging stations along route
const findStationsAlongRoute = async (startLat, startLon, endLat, endLon, maxDistance = 30) => {
  const midLat = (startLat + endLat) / 2;
  const midLon = (startLon + endLon) / 2;
  const routeDistance = haversineDistance(startLat, startLon, endLat, endLon);

  try {
    const stations = await ChargingStation.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [midLon, midLat] },
          $maxDistance: (routeDistance / 2 + maxDistance) * 1000
        }
      },
      availability: 'available'
    }).limit(10);
    return stations;
  } catch (err) {
    return [];
  }
};

// @desc    Calculate route
// @route   POST /api/routes/calculate
const calculateRoute = async (req, res) => {
  try {
    const {
      startLocation,
      destination,
      batteryCapacity,
      efficiency,
      currentBatteryPercent = 100
    } = req.body;

    if (!startLocation || !destination || !batteryCapacity || !efficiency) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const distance = haversineDistance(
      startLocation.lat, startLocation.lon,
      destination.lat, destination.lon
    );

    const currentBatteryKwh = (batteryCapacity * currentBatteryPercent) / 100;
    const batteryRequired = distance / efficiency; // kWh needed
    const batteryRemaining = currentBatteryKwh - batteryRequired;
    const chargingRequired = batteryRemaining < (batteryCapacity * 0.1); // less than 10% remaining

    const routeCoordinates = generateRouteCoordinates(
      startLocation.lat, startLocation.lon,
      destination.lat, destination.lon
    );

    // Estimate duration (assuming avg 80 km/h)
    const duration = Math.round((distance / 80) * 60);

    let chargingStops = [];
    if (chargingRequired) {
      const nearbyStations = await findStationsAlongRoute(
        startLocation.lat, startLocation.lon,
        destination.lat, destination.lon
      );
      chargingStops = nearbyStations.slice(0, 3).map(s => ({
        stationId: s._id,
        stationName: s.stationName,
        lat: s.latitude,
        lon: s.longitude,
        chargerType: s.chargerType,
        powerOutput: s.powerOutput
      }));
    }

    // Save route to DB
    const route = await Route.create({
      userId: req.user.id,
      startLocation: { name: startLocation.name, lat: startLocation.lat, lon: startLocation.lon },
      destination: { name: destination.name, lat: destination.lat, lon: destination.lon },
      distance: Math.round(distance * 10) / 10,
      batteryCapacity,
      efficiency,
      batteryRequired: Math.round(batteryRequired * 10) / 10,
      batteryRemaining: Math.round(batteryRemaining * 10) / 10,
      chargingRequired,
      chargingStops,
      routeCoordinates,
      duration
    });

    res.json({
      success: true,
      route: {
        id: route._id,
        startLocation: route.startLocation,
        destination: route.destination,
        distance: route.distance,
        batteryCapacity,
        efficiency,
        batteryRequired: route.batteryRequired,
        batteryRemaining: route.batteryRemaining,
        batteryRemainingPercent: Math.round((route.batteryRemaining / batteryCapacity) * 100),
        chargingRequired: route.chargingRequired,
        chargingStops: route.chargingStops,
        routeCoordinates: route.routeCoordinates,
        duration: route.duration,
        createdAt: route.createdAt
      }
    });
  } catch (error) {
    console.error('Calculate route error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get route history
// @route   GET /api/routes/history
const getRouteHistory = async (req, res) => {
  try {
    const routes = await Route.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-routeCoordinates');

    res.json({ success: true, routes });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get single route
// @route   GET /api/routes/:id
const getRoute = async (req, res) => {
  try {
    const route = await Route.findOne({ _id: req.params.id, userId: req.user.id });
    if (!route) {
      return res.status(404).json({ success: false, message: 'Route not found' });
    }
    res.json({ success: true, route });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete route
// @route   DELETE /api/routes/:id
const deleteRoute = async (req, res) => {
  try {
    const route = await Route.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!route) {
      return res.status(404).json({ success: false, message: 'Route not found' });
    }
    res.json({ success: true, message: 'Route deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { calculateRoute, getRouteHistory, getRoute, deleteRoute };
