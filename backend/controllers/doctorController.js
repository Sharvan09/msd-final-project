const User = require('../models/User');

const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');
    res.json(doctors);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const getDoctorById = async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id).select('-password');

    if (!doctor || doctor.role !== 'doctor') {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json(doctor);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const updateDoctorProfile = async (req, res) => {
  try {
    // Only doctors can update their own profile
    if (req.user.role !== 'doctor' || req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { name, phone, address, specialization, licenseNumber, experience } = req.body;

    const updateFields = {};
    if (name) updateFields.name = name;
    if (phone) updateFields.phone = phone;
    if (address) updateFields.address = address;
    if (specialization) updateFields.specialization = specialization;
    if (licenseNumber) updateFields.licenseNumber = licenseNumber;
    if (experience !== undefined) updateFields.experience = experience;

    const doctor = await User.findByIdAndUpdate(req.params.id, updateFields, { new: true }).select('-password');
    res.json(doctor);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = { getDoctors, getDoctorById, updateDoctorProfile };
