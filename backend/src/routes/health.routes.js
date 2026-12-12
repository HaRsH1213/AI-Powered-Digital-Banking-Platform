const express = require('express');
const healthController = require('../controller/health.controller')

const healthRoutes = express.Router()

healthRoutes.get("/health", healthController.healthCheck)

module.exports = healthRoutes