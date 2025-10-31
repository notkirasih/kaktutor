const mongoose = require('mongoose');

const menteeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  gradeLevel: { type: String, default: "SMA" }, // SD, SMP, SMA, Mahasiswa
  enrolledSubjects: [{ type: String }], // daftar mapel yang diikuti
  joinedTutors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tutor' }],
  profileImage: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model('Mentee', menteeSchema);

