const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// GET /api/orders
router.get('/', orderController.getAllOrders);

// POST /api/orders
router.post('/', orderController.createOrder);

module.exports = router;