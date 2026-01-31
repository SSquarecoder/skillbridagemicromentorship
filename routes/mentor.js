const express = require('express');
const Session = require('../models/Session');
const Course = require('../models/Course');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// GET /api/mentor/sessions - Get all mentor's sessions
router.get('/sessions', async (req, res) => {
  try {
    const sessions = await Session.find({ mentorId: req.user.userId })
      .populate('studentId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(sessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ message: 'Server error fetching sessions' });
  }
});

// PUT /api/mentor/session/:sessionId/accept - Accept and schedule a session
router.put('/session/:sessionId/accept', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { scheduledDate, scheduledTime } = req.body;

    if (!scheduledDate || !scheduledTime) {
      return res.status(400).json({ message: 'Scheduled date and time are required' });
    }

    // Find session and verify it belongs to this mentor
    const session = await Session.findOne({
      _id: sessionId,
      mentorId: req.user.userId,
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Update session
    session.status = 'scheduled';
    session.scheduledDate = new Date(scheduledDate);
    session.scheduledTime = scheduledTime;

    await session.save();

    // Populate student info before returning
    await session.populate('studentId', 'name email');

    res.json({ 
      message: 'Session accepted and scheduled successfully',
      session
    });
  } catch (error) {
    console.error('Error accepting session:', error);
    res.status(500).json({ message: 'Server error accepting session' });
  }
});

// PUT /api/mentor/session/:sessionId/reject - Reject a session
router.put('/session/:sessionId/reject', async (req, res) => {
  try {
    const { sessionId } = req.params;

    // Find session and verify it belongs to this mentor
    const session = await Session.findOne({
      _id: sessionId,
      mentorId: req.user.userId,
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Update session status
    session.status = 'rejected';
    await session.save();

    // Populate student info before returning
    await session.populate('studentId', 'name email');

    res.json({ 
      message: 'Session rejected successfully',
      session
    });
  } catch (error) {
    console.error('Error rejecting session:', error);
    res.status(500).json({ message: 'Server error rejecting session' });
  }
});

// POST /api/mentor/course - Create a new course
router.post('/course', async (req, res) => {
  try {
    const { title, description, price, content } = req.body;

    // Validate input
    if (!title || !description || price === undefined || !content) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Create new course
    const newCourse = new Course({
      title,
      description,
      mentorId: req.user.userId,
      price,
      content,
    });

    await newCourse.save();

    res.status(201).json({ 
      message: 'Course created successfully',
      course: newCourse
    });
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ message: 'Server error creating course' });
  }
});

// GET /api/mentor/courses - Get all mentor's courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find({ mentorId: req.user.userId })
      .sort({ createdAt: -1 });
    
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ message: 'Server error fetching courses' });
  }
});

module.exports = router;
