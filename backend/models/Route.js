const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startLocation: {
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true }
  },
  destination: {
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true }
  },
  distance: {
    type: Number,
    required: true
  },
  batteryCapacity: {
    type: Number,
    required: true
  },
  efficiency: {
    type: Number,
    required: true
  },
  batteryRequired: {
    type: Number,
    required: true
  },
  batteryRemaining: {
    type: Number,
    required: true
  },
  chargingRequired: {
    type: Boolean,
    default: false
  },
  chargingStops: [
    {
      stationId: { type: mongoose.Schema.Types.ObjectId, ref: 'ChargingStation' },
      stationName: String,
      lat: Number,
      lon: Number,
      chargerType: String,
      powerOutput: Number
    }
  ],
  routeCoordinates: [
    {
      lat: Number,
      lon: Number
    }
  ],
  duration: {
    type: Number // in minutes
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Route', routeSchema);
