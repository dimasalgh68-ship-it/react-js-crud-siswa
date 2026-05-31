const express = require('express');
const router = express.Router();
const db = require('../db.js');

// Create a student
router.post('/', (req, res) => {
    const { nama, kelas, alamat } = req.body;
    const sql = 'INSERT INTO siswa (nama, kelas, alamat) VALUES (?, ?, ?)';

    db.query(sql, [nama, kelas, alamat], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            res.status(500).json({ error: 'Failed to insert data' });
        } else {
            res.status(201).json({ message: 'Data inserted successfully', id: result.insertId });
        }
    });
});

// Get all students
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM siswa';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            res.status(500).json({ error: 'Failed to fetch data' });
        } else {
            res.json(results);
        }
    });
});

// Get a student by ID
router.get('/:id', (req, res) => {
    const sql = 'SELECT * FROM siswa WHERE id = ?';
    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error('Error fetching data:', err);
            res.status(500).json({ error: 'Failed to fetch data' });
        } else {
            if (result.length === 0) {
                res.status(404).json({ error: 'Student not found' });
            } else {
                res.json(result[0]);
            }
        }
    });
});

// Update a student
router.put('/:id', (req, res) => {
    const { nama, kelas, alamat } = req.body;
    const sql = 'UPDATE siswa SET nama = ?, kelas = ?, alamat = ? WHERE id = ?';

    db.query(sql, [nama, kelas, alamat, req.params.id], (err, result) => {
        if (err) {
            console.error('Error updating data:', err);
            res.status(500).json({ error: 'Failed to update data' });
        } else {
            if (result.affectedRows === 0) {
                res.status(404).json({ error: 'Student not found' });
            } else {
                res.json({ message: 'Data updated successfully' });
            }
        }
    });
});

// Delete a student
router.delete('/:id', (req, res) => {
    const sql = 'DELETE FROM siswa WHERE id = ?';
    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error('Error deleting data:', err);
            res.status(500).json({ error: 'Failed to delete data' });
        } else {
            if (result.affectedRows === 0) {
                res.status(404).json({ error: 'Student not found' });
            } else {
                res.json({ message: 'Data deleted successfully' });
            }
        }
    });
});

module.exports = router;
