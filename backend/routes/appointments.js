const express = require('express');
const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} = require('../controllers/appointmentController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   POST api/appointments
// @desc    Create appointment
// @access  Private
router.post('/', auth, createAppointment);

// @route   GET api/appointments
// @desc    Get all appointments for user
// @access  Private
router.get('/', auth, getAppointments);

// @route   GET api/appointments/:id
// @desc    Get appointment by ID
// @access  Private
router.get('/:id', auth, getAppointmentById);

// @route   PUT api/appointments/:id
// @desc    Update appointment
// @access  Private
router.put('/:id', auth, updateAppointment);

// @route   DELETE api/appointments/:id
// @desc    Delete appointment
// @access  Private
router.delete('/:id', auth, deleteAppointment);

module.exports = router;
