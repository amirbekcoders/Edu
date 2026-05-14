const express = require('express');
const router = express.Router();
const { getUserCertificates, issueCertificate } = require('../controllers/certificateController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getUserCertificates).post(protect, admin, issueCertificate);

module.exports = router;
