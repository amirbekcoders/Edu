const Course = require('../models/Course');

const getCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// Admin only
const createCourse = async (req, res) => {
    try {
        const { title, description, teacher, category, price, thumbnail } = req.body;
        const course = new Course({
            title, description, teacher, category, price, thumbnail
        });
        const createdCourse = await course.save();
        res.status(201).json(createdCourse);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getCourses, getCourseById, createCourse };
