// backend/routes/helpRequestRoutes.js
const express = require('express');
const router = express.Router();
const {
  submitHelpRequest,
  getAllHelpRequests
} = require('../controllers/helpRequestController');

router.post('/', submitHelpRequest);
router.get('/', getAllHelpRequests);

module.exports = router;
