const express = require('express');
const router = express.Router();
const { calculateRoute, getRouteHistory, getRoute, deleteRoute } = require('../controllers/routeController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/calculate', calculateRoute);
router.get('/history', getRouteHistory);
router.get('/:id', getRoute);
router.delete('/:id', deleteRoute);

module.exports = router;
