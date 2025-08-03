const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products
router.get('/', productController.getAllProducts);

// POST /api/products
router.post('/', productController.createProduct);

module.exports = router;