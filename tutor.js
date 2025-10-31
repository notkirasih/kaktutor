const mongoose = require('mongoose');

const tutorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  experience: { type: Number, default: 0 }, // tahun pengalaman
  rating: { type: Number, default: 0 },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  profileImage: { type: String, default: "" },
  bio: { type: String, default: "" },
  verified: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Tutor', tutorSchema);

