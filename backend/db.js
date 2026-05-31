const mysql = require('mysql');

const {
  DB_HOST = 'localhost',
  DB_USER = 'sekolah',
  DB_PASSWORD = '',
  DB_NAME = 'siswa',
} = process.env;

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'sekolah',
});

db.connect((err) => {
  if (err) {
    console.error(`Error connecting to database (${DB_USER}@${DB_HOST}):`, err);
    return;
  }
  console.log('Connected to database');
});

module.exports = db;
