const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// ✅ Test route to check backend connection
router.get('/test', (req, res) => {
  res.json({ message: 'Hello from backend 👋' });
});

// 🔐 Auth routes
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
