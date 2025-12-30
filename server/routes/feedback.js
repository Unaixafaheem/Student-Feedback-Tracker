const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// GET route to return all feedback
router.get('/', async (req, res) => {
  try {
    // Fetch all feedback from MongoDB, sorted by newest first
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: feedbacks.length,
      data: feedbacks
    });
  } catch (error) {
    console.error('Error fetching feedback:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback',
      error: error.message
    });
  }
});

// POST route to receive new feedback
router.post('/', async (req, res) => {
  try {
    const { name, message } = req.body;

    // Validate input
    if (!name || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both name and message'
      });
    }

    // Save submitted feedback into MongoDB
    const newFeedback = await Feedback.create({
      name: name.trim(),
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: newFeedback
    });
  } catch (error) {
    console.error('Error saving feedback:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback',
      error: error.message
    });
  }
});

module.exports = router;

