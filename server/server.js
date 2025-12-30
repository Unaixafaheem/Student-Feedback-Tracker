const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable CORS for frontend-backend connection
app.use(express.json()); // Parse JSON request bodies

// Import routes
const feedbackRoutes = require('./routes/feedback');

// Use routes
app.use('/api/feedback', feedbackRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Student Feedback Tracker API' });
});

// MongoDB connection string (use environment variable or default)
// Using a unique database name for this project
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/feedback_tracker_233787';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
  });

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api/feedback`);
});

