const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

// GET /api/employees
router.get('/', employeeController.getAllEmployees);

// POST /api/employees
router.post('/', employeeController.createEmployee);

module.exports = router;