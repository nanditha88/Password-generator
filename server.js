const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(bodyParser.json());

// MySQL connection setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'librarydb'
});

db.connect(err => {
    if (err) throw err;
    console.log('Database connected!');
});

// API to get all users
app.get('/api/user', (req, res) => {
    db.query('SELECT * FROM user', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// API to add a new user
app.post('/api/user', (req, res) => {
    const { First_name, Middle_name, Last_name, Date_of_birth, Phone_number, Gender, Cource, Address } = req.body;
    db.query(
        'INSERT INTO user (First_name, Middle_name, Last_name, Date_of_birth, Phone_number, Gender, Cource, Address) VALUES (?, ?, ?, ?, ?, ?,?, ?)',
        [First_name, Middle_name, Last_name, Date_of_birth, Phone_number, Gender, Cource, Address],
        (err, result) => {
            if (err) throw err;
            res.status(201).json({ id: result.insertId });
        }
    );
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
