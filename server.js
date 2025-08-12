require('dotenv').config(); // ✅ Load .env variables first

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const helpRoutes = require('./routes/helpRequestRoutes');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000; // ✅ Use from .env or fallback to 5000

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/help', helpRoutes);
app.use('/api/auth', authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected');
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err);
});
