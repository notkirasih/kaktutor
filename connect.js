const mongoose = require('mongoose');

// Ganti ini dengan connection string MongoDB Atlas kamu
const uri = "mongodb+srv://Kaktutor:kaktutor123.@kaktutor.i8ozb8n.mongodb.net/?appName=KakTutor";

// Buat schema
const tutorSchema = new mongoose.Schema({
  name: String,
  kelas: String,
  umur: Number,
  password: String,
  email: String,
});

// Buat model
const Tutor = mongoose.model('Tutor', tutorSchema);

// Koneksi dan tambah data
async function main() {
  await mongoose.connect(uri);
  console.log("✅ Connected to MongoDB!");

  // Contoh data
  const newTutor = new Tutor({
    name: "Rafi Ahmad",
    subject: "Matematika",
    rating: 4.8,
    image: "https://example.com/rafi.jpg"
  });

  await newTutor.save();
  console.log("🎉 Data berhasil ditambahkan!");
  mongoose.connection.close();
}

main().catch(err => console.error(err));
