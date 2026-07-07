const mongoose = require('mongoose');

const chargingStationSchema = new mongoose.Schema({
  stationName: {
    type: String,
    required: [true, 'Station name is required'],
    trim: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  address: {
    type: String,
    trim: true
  },
  chargerType: {
    type: String,
    enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger', 'GB/T'],
    required: true
  },
  powerOutput: {
    type: Number, // in kW
    required: true,
    min: [3.7, 'Power output must be at least 3.7 kW']
  },
  numberOfConnectors: {
    type: Number,
    default: 2
  },
  availability: {
    type: String,
    enum: ['available', 'occupied', 'offline'],
    default: 'available'
  },
  network: {
    type: String,
    default: 'Public'
  },
  amenities: [String],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4.0
  },
  pricePerKwh: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 2dsphere index for geospatial queries
chargingStationSchema.index({ location: '2dsphere' });

// Sync location.coordinates with latitude/longitude before save
chargingStationSchema.pre('save', function(next) {
  this.location.coordinates = [this.longitude, this.latitude];
  next();
});

module.exports = mongoose.model('ChargingStation', chargingStationSchema);
