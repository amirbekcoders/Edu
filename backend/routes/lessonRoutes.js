const express = require('express');
const router = express.Router();
const { getLessonsByCourse, createLesson } = require('../controllers/lessonController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/course/:courseId').get(protect, getLessonsByCourse);
router.route('/').post(protect, admin, createLesson);

module.exports = router;
