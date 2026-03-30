const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối Database
const db = mysql.createPool({
    host: process.env.DB_HOST || 'db',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root_password',
    database: process.env.DB_NAME || 'devops_db'
});

// Route /health
app.get('/health', (req, res) => res.json({ status: "ok" }));

// Route /about
app.get('/about', (req, res) => {
    db.query('SELECT * FROM student LIMIT 1', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results[0] || { fullname: "Le Tuan Anh", student_id: "2251220059", class_name: "22CT2" });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));