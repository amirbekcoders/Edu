const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

const getLessonsByCourse = async (req, res) => {
    try {
        const lessons = await Lesson.find({ course: req.params.courseId }).sort({ order: 1 });
        res.json(lessons);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const createLesson = async (req, res) => {
    try {
        const { courseId, title, description, videoUrl, order } = req.body;
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        
        const lesson = new Lesson({
            course: courseId, title, description, videoUrl, order
        });
        const createdLesson = await lesson.save();
        res.status(201).json(createdLesson);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getLessonsByCourse, createLesson };
