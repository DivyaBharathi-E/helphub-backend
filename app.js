const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helpRoutes = require('./routes/helpRequestRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/help', helpRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/community-helphub', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB connected successfully');
  app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
  });
})
.catch(err => {
  console.error('MongoDB connection error:', err);
});
