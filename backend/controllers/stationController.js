const ChargingStation = require('../models/ChargingStation');

// @desc    Get nearby stations
// @route   GET /api/stations/nearby?lat=&lon=&radius=
const getNearbyStations = async (req, res) => {
  try {
    const { lat, lon, radius = 50 } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ success: false, message: 'Latitude and longitude are required' });
    }

    const stations = await ChargingStation.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lon), parseFloat(lat)] },
          $maxDistance: parseFloat(radius) * 1000
        }
      }
    }).limit(20);

    res.json({ success: true, stations });
  } catch (error) {
    console.error('Nearby stations error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get stations along route
// @route   GET /api/stations/route?startLat=&startLon=&endLat=&endLon=
const getStationsAlongRoute = async (req, res) => {
  try {
    const { startLat, startLon, endLat, endLon } = req.query;

    if (!startLat || !startLon || !endLat || !endLon) {
      return res.status(400).json({ success: false, message: 'Start and end coordinates are required' });
    }

    const midLat = (parseFloat(startLat) + parseFloat(endLat)) / 2;
    const midLon = (parseFloat(startLon) + parseFloat(endLon)) / 2;

    const stations = await ChargingStation.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [midLon, midLat] },
          $maxDistance: 100000
        }
      }
    }).limit(15);

    res.json({ success: true, stations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get all stations
// @route   GET /api/stations
const getAllStations = async (req, res) => {
  try {
    const { page = 1, limit = 20, availability, chargerType } = req.query;
    const filter = {};
    if (availability) filter.availability = availability;
    if (chargerType) filter.chargerType = chargerType;

    const stations = await ChargingStation.find(filter)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await ChargingStation.countDocuments(filter);

    res.json({ success: true, stations, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Add charging station (Admin)
// @route   POST /api/stations/add
const addStation = async (req, res) => {
  try {
    const {
      stationName, latitude, longitude, chargerType,
      powerOutput, availability, address, network,
      numberOfConnectors, amenities, pricePerKwh
    } = req.body;

    if (!stationName || !latitude || !longitude || !chargerType || !powerOutput) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const station = await ChargingStation.create({
      stationName, latitude, longitude, chargerType,
      powerOutput, availability: availability || 'available',
      address, network, numberOfConnectors,
      amenities: amenities || [], pricePerKwh: pricePerKwh || 0
    });

    res.status(201).json({ success: true, message: 'Station added', station });
  } catch (error) {
    console.error('Add station error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Update station (Admin)
// @route   PUT /api/stations/update/:id
const updateStation = async (req, res) => {
  try {
    const station = await ChargingStation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!station) {
      return res.status(404).json({ success: false, message: 'Station not found' });
    }

    // Update coordinates if lat/lon changed
    if (req.body.latitude || req.body.longitude) {
      station.location.coordinates = [station.longitude, station.latitude];
      await station.save();
    }

    res.json({ success: true, message: 'Station updated', station });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete station (Admin)
// @route   DELETE /api/stations/delete/:id
const deleteStation = async (req, res) => {
  try {
    const station = await ChargingStation.findByIdAndDelete(req.params.id);
    if (!station) {
      return res.status(404).json({ success: false, message: 'Station not found' });
    }
    res.json({ success: true, message: 'Station deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getNearbyStations, getStationsAlongRoute, getAllStations, addStation, updateStation, deleteStation };
