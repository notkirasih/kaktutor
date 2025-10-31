const Tutor = require('./models/Tutor');
const Mentee = require('./models/Mentee');
const Admin = require('./models/Admin');

// contoh penggunaan
const tutor1 = new Tutor('Kira', 'Matematika', 'kira@example.com');
console.log(tutor1.getInfo());
