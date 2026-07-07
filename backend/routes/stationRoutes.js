const express = require('express');
const router = express.Router();
const {
  getNearbyStations, getStationsAlongRoute, getAllStations,
  addStation, updateStation, deleteStation
} = require('../controllers/stationController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/nearby', protect, getNearbyStations);
router.get('/route', protect, getStationsAlongRoute);
router.get('/', protect, getAllStations);
router.post('/add', protect, adminOnly, addStation);
router.put('/update/:id', protect, adminOnly, updateStation);
router.delete('/delete/:id', protect, adminOnly, deleteStation);

module.exports = router;
