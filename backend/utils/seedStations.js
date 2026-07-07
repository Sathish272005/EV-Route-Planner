const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const ChargingStation = require('../models/ChargingStation');

const sampleStations = [
  { stationName: 'Tesla Supercharger - Mumbai Central', latitude: 18.9696, longitude: 72.8194, chargerType: 'Tesla Supercharger', powerOutput: 250, address: 'Mumbai Central, Mumbai', availability: 'available', network: 'Tesla', numberOfConnectors: 8, pricePerKwh: 15 },
  { stationName: 'Tata Power EV - BKC', latitude: 19.0596, longitude: 72.8656, chargerType: 'CCS', powerOutput: 50, address: 'Bandra Kurla Complex, Mumbai', availability: 'available', network: 'Tata Power', numberOfConnectors: 4, pricePerKwh: 12 },
  { stationName: 'Ather Grid - Pune Station', latitude: 18.5204, longitude: 73.8567, chargerType: 'Type 2', powerOutput: 7.4, address: 'Pune Railway Station', availability: 'available', network: 'Ather', numberOfConnectors: 6, pricePerKwh: 10 },
  { stationName: 'ChargeZone - Nashik Highway', latitude: 19.9975, longitude: 73.7898, chargerType: 'CCS', powerOutput: 60, address: 'Mumbai-Nashik Highway', availability: 'available', network: 'ChargeZone', numberOfConnectors: 3, pricePerKwh: 13 },
  { stationName: 'MG EV Charge - Lonavala', latitude: 18.7481, longitude: 73.4072, chargerType: 'CCS', powerOutput: 50, address: 'Lonavala, Maharashtra', availability: 'available', network: 'MG Motors', numberOfConnectors: 2, pricePerKwh: 14 },
  { stationName: 'HPCL Fast Charge - Surat', latitude: 21.1702, longitude: 72.8311, chargerType: 'CHAdeMO', powerOutput: 100, address: 'Surat Highway', availability: 'available', network: 'HPCL', numberOfConnectors: 4, pricePerKwh: 11 },
  { stationName: 'Fortum - Ahmedabad', latitude: 23.0225, longitude: 72.5714, chargerType: 'CCS', powerOutput: 50, address: 'SG Highway, Ahmedabad', availability: 'available', network: 'Fortum', numberOfConnectors: 3, pricePerKwh: 12 },
  { stationName: 'Zeon - Bangalore Koramangala', latitude: 12.9352, longitude: 77.6245, chargerType: 'Type 2', powerOutput: 22, address: 'Koramangala, Bangalore', availability: 'available', network: 'Zeon', numberOfConnectors: 5, pricePerKwh: 9 },
  { stationName: 'Tesla Supercharger - Delhi', latitude: 28.6139, longitude: 77.2090, chargerType: 'Tesla Supercharger', powerOutput: 250, address: 'Connaught Place, New Delhi', availability: 'available', network: 'Tesla', numberOfConnectors: 12, pricePerKwh: 16 },
  { stationName: 'BESCOM EV - Whitefield', latitude: 12.9698, longitude: 77.7500, chargerType: 'CCS', powerOutput: 30, address: 'Whitefield, Bangalore', availability: 'occupied', network: 'BESCOM', numberOfConnectors: 4, pricePerKwh: 8 },
  { stationName: 'ChargeGrid - Chennai OMR', latitude: 12.8406, longitude: 80.2260, chargerType: 'Type 2', powerOutput: 22, address: 'OMR, Chennai', availability: 'available', network: 'ChargeGrid', numberOfConnectors: 3, pricePerKwh: 11 },
  { stationName: 'EESL Fast Charger - Hyderabad', latitude: 17.3850, longitude: 78.4867, chargerType: 'CCS', powerOutput: 60, address: 'Hitech City, Hyderabad', availability: 'available', network: 'EESL', numberOfConnectors: 6, pricePerKwh: 10 },
  { stationName: 'Volttic - Kolkata', latitude: 22.5726, longitude: 88.3639, chargerType: 'CHAdeMO', powerOutput: 50, address: 'Park Street, Kolkata', availability: 'offline', network: 'Volttic', numberOfConnectors: 2, pricePerKwh: 12 },
  { stationName: 'Exponent - Jaipur', latitude: 26.9124, longitude: 75.7873, chargerType: 'CCS', powerOutput: 30, address: 'MI Road, Jaipur', availability: 'available', network: 'Exponent', numberOfConnectors: 4, pricePerKwh: 10 },
  { stationName: 'IOCL EV Point - Gurugram', latitude: 28.4595, longitude: 77.0266, chargerType: 'Type 2', powerOutput: 22, address: 'DLF Cyber City, Gurugram', availability: 'available', network: 'IOCL', numberOfConnectors: 3, pricePerKwh: 13 }
];

const seedStations = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await ChargingStation.deleteMany({});
    console.log('Cleared existing stations');

    await ChargingStation.insertMany(sampleStations);
    console.log(`✅ Seeded ${sampleStations.length} charging stations`);

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedStations();
