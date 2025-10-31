const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const uri = "mongodb+srv://Kaktutor:kaktutor123.@kaktutor.i8ozb8n.mongodb.net/?appName=KakTutor";

mongoose.connect(uri)
  .then(() => console.log("✅ Connected to MongoDB!"))
  .catch(err => console.error(err));

// Schema Tutor
const tutorSchema = new mongoose.Schema({
  name: String,
  kelas: String,
  umur: Number,
  password: String,
  email: String
});

const Tutor = mongoose.model("Tutor", tutorSchema);

// Endpoint tambah tutor
app.post("/tutor", async (req, res) => {
  try {
    const newTutor = new Tutor(req.body);
    await newTutor.save();
    res.status(201).json({ message: "Tutor berhasil ditambahkan!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint lihat semua tutor
app.get("/tutor", async (req, res) => {
  const tutors = await Tutor.find();
  res.json(tutors);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
