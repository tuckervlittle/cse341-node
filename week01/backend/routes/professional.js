// Needed Resources
const express = require('express');
const router = express.Router();
const professionalController = require('../controllers/professional');

/* ***********************
 * GET Routes
 * ***********************/
// GET all professionals
router.get('/', professionalController.getData);

/* ***********************
 * POST Routes
 * ***********************/


module.exports = router;