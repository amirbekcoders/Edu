const Certificate = require('../models/Certificate');
const Course = require('../models/Course');

const getUserCertificates = async (req, res) => {
    try {
        const certificates = await Certificate.find({ student: req.user._id }).populate('course', 'title');
        res.json(certificates);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const issueCertificate = async (req, res) => {
    try {
        const { studentId, courseId, certificateUrl } = req.body;
        const exists = await Certificate.findOne({ student: studentId, course: courseId });
        if (exists) {
            return res.status(400).json({ message: 'Certificate already issued for this course' });
        }
        const certificate = new Certificate({
            student: studentId,
            course: courseId,
            certificateUrl
        });
        const createdCertificate = await certificate.save();
        res.status(201).json(createdCertificate);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getUserCertificates, issueCertificate };
