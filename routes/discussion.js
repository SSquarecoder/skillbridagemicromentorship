const express = require('express');
const Discussion = require('../models/Discussion');
const Course = require('../models/Course');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// GET /api/discussion/:courseId - Get all discussions for a course
router.get('/:courseId', async (req, res) => {
  try {
    const { courseId } = req.params;

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Find all discussions for the course
    const discussions = await Discussion.find({ courseId })
      .populate('userId', 'name')
      .sort({ createdAt: 1 }); // Sort ascending (oldest first)
    
    res.json(discussions);
  } catch (error) {
    console.error('Error fetching discussions:', error);
    res.status(500).json({ message: 'Server error fetching discussions' });
  }
});

// POST /api/discussion/:courseId - Post a new discussion message
router.post('/:courseId', async (req, res) => {
  try {
    const { courseId } = req.params;
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    if (message.trim().length < 3) {
      return res.status(400).json({ message: 'Message must be at least 3 characters long' });
    }

    if (message.trim().length > 1000) {
      return res.status(400).json({ message: 'Message must not exceed 1000 characters' });
    }

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Create new discussion
    const newDiscussion = new Discussion({
      courseId,
      userId: req.user.userId,
      message: message.trim(),
    });

    await newDiscussion.save();

    // Populate user info before returning
    await newDiscussion.populate('userId', 'name');

    res.status(201).json({ 
      message: 'Discussion posted successfully',
      discussion: newDiscussion
    });
  } catch (error) {
    console.error('Error posting discussion:', error);
    res.status(500).json({ message: 'Server error posting discussion' });
  }
});

module.exports = router;
