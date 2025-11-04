const express = require('express');
const { getDoctors, getDoctorById, updateDoctorProfile } = require('../controllers/doctorController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/doctors
// @desc    Get all doctors
// @access  Public
router.get('/', getDoctors);

// @route   GET api/doctors/:id
// @desc    Get doctor by ID
// @access  Public
router.get('/:id', getDoctorById);

// @route   PUT api/doctors/:id
// @desc    Update doctor profile
// @access  Private (Doctor only)
router.put('/:id', auth, authorize('doctor'), updateDoctorProfile);

module.exports = router;
