const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Step 1: Connect to MySQL without specifying a database
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  multipleStatements: true
});

db.connect(err => {
  if (err) {
    console.error('Initial connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL server.');

  // Step 2: Create database if it doesn't exist
  db.query(`CREATE DATABASE IF NOT EXISTS saba`, (err) => {
    if (err) throw err;
    console.log('Database "saba" is ready.');

    // Step 3: Switch to the new database
    db.changeUser({ database: 'saba' }, (err) => {
      if (err) throw err;

      // Step 4: Create Employees table if it doesn't exist
      const createTable = `
        CREATE TABLE IF NOT EXISTS Employees (
          EmployeeId INT AUTO_INCREMENT PRIMARY KEY,
          FirstName VARCHAR(100),
          LastName VARCHAR(100),
          Phone VARCHAR(30),
          Role VARCHAR(50),
          Status VARCHAR(20) DEFAULT 'Active',
          HiredAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
      `;
      db.query(createTable, (err) => {
        if (err) throw err;
        console.log('Employees table is ready.');
      });
    });
  });
});

// GET all employees
app.get('/employees', (req, res) => {
  db.query('SELECT * FROM Employees', (err, results) => {
    if (err) return res.status(500).send(err.message);
    const formatted = results.map(emp => ({
      id: emp.EmployeeId,
      name: `${emp.FirstName} ${emp.LastName}`,
      phone: emp.Phone,
      role: emp.Role,
      status: emp.Status,
      hiredAt: emp.HiredAt
    }));
    res.json(formatted);
  });
});

// POST a new employee
app.post('/employees', (req, res) => {
  const { firstName, lastName, phone, role } = req.body;
  if (!firstName || !lastName || !phone || !role) {
    return res.status(400).send('Missing required fields');
  }

  const sql = `
    INSERT INTO Employees (FirstName, LastName, Phone, Role)
    VALUES (?, ?, ?, ?)
  `;
  db.query(sql, [firstName, lastName, phone, role], (err, result) => {
    if (err) return res.status(500).send(err.message);
    res.status(201).json({ message: 'Employee added', id: result.insertId });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


