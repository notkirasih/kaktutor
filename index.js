// index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import model
const Tutor = require('./models/Tutor');
const Mentee = require('./models/Mentee');
const Admin = require('./models/Admin');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔗 Ganti dengan URI MongoDB Atlas kamu
const uri = "mongodb+srv://Kaktutor:kaktutor123.@kaktutor.i8ozb8n.mongodb.net/KakTutor?retryWrites=true&w=majority";

// 🧠 Koneksi MongoDB
mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// 🧾 Route: Tambah tutor baru
app.post('/api/tutors', async (req, res) => {
  try {
    const tutor = new Tutor(req.body);
    await tutor.save();
    res.status(201).json({ message: 'Tutor berhasil ditambahkan!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menambahkan tutor' });
  }
});

// 🧾 Route: Ambil semua tutor
app.get('/api/tutors', async (req, res) => {
  try {
    const tutors = await Tutor.find();
    res.json(tutors);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data tutor' });
  }
});

// Jalankan server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
