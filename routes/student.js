const express = require('express');
const User = require('../models/User');
const Session = require('../models/Session');
const Course = require('../models/Course');
const Purchase = require('../models/Purchase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// GET /api/student/mentors - Get all mentors
router.get('/mentors', async (req, res) => {
  try {
    const mentors = await User.find({ role: 'mentor' }).select('name email');
    res.json(mentors);
  } catch (error) {
    console.error('Error fetching mentors:', error);
    res.status(500).json({ message: 'Server error fetching mentors' });
  }
});

// POST /api/student/session - Request a session with a mentor
router.post('/session', async (req, res) => {
  try {
    const { mentorId } = req.body;

    if (!mentorId) {
      return res.status(400).json({ message: 'Mentor ID is required' });
    }

    // Verify mentor exists
    const mentor = await User.findById(mentorId);
    if (!mentor || mentor.role !== 'mentor') {
      return res.status(404).json({ message: 'Mentor not found' });
    }

    // Check if there's already a pending session with this mentor
    const existingPendingSession = await Session.findOne({
      studentId: req.user.userId,
      mentorId,
      status: 'not_seen'
    });

    if (existingPendingSession) {
      return res.status(400).json({ message: 'You already have a pending session request with this mentor' });
    }

    // Create new session
    const newSession = new Session({
      studentId: req.user.userId,
      mentorId,
      status: 'not_seen',
    });

    await newSession.save();

    res.status(201).json({ 
      message: 'Session request created successfully',
      session: newSession
    });
  } catch (error) {
    console.error('Error creating session:', error);
    res.status(500).json({ message: 'Server error creating session' });
  }
});

// GET /api/student/sessions - Get all student's sessions
router.get('/sessions', async (req, res) => {
  try {
    const sessions = await Session.find({ studentId: req.user.userId })
      .populate('mentorId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(sessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ message: 'Server error fetching sessions' });
  }
});

// GET /api/student/courses - Get all available courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('mentorId', 'name')
      .sort({ createdAt: -1 });
    
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ message: 'Server error fetching courses' });
  }
});

// POST /api/student/purchase/:courseId - Purchase a course
router.post('/purchase/:courseId', async (req, res) => {
  try {
    const { courseId } = req.params;

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if already purchased
    const existingPurchase = await Purchase.findOne({
      studentId: req.user.userId,
      courseId,
    });

    if (existingPurchase) {
      return res.status(400).json({ message: 'Course already purchased' });
    }

    // Create purchase
    const newPurchase = new Purchase({
      studentId: req.user.userId,
      courseId,
    });

    await newPurchase.save();

    res.status(201).json({ 
      message: 'Course purchased successfully',
      purchase: newPurchase
    });
  } catch (error) {
    console.error('Error purchasing course:', error);
    res.status(500).json({ message: 'Server error purchasing course' });
  }
});

// GET /api/student/my-courses - Get student's purchased courses
router.get('/my-courses', async (req, res) => {
  try {
    const purchases = await Purchase.find({ studentId: req.user.userId })
      .populate('courseId')
      .sort({ purchaseDate: -1 });
    
    // Extract courses from purchases
    const courses = purchases.map(purchase => purchase.courseId);
    
    res.json(courses);
  } catch (error) {
    console.error('Error fetching purchased courses:', error);
    res.status(500).json({ message: 'Server error fetching purchased courses' });
  }
});

module.exports = router;
