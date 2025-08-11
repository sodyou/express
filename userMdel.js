const mysql = require('mysql2');
const userModel = require('./userModel');

const db = mysql.createConnection({
    host: 'localhost',     // your MySQL host
    user: 'root',          // your MySQL user
    /* password: 'password', */  // your MySQL password
    database: 'mvdb1'    // your database name
  });

// Create a new user
userModel.createUser('john_doe', 'password123');

// Get a user by username
userModel.getUserByUsername('john_doe', (err, user) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('User found:', user);
  }
});

// Update user roles
userModel.updateUserRoles('john_doe', { User: 2001, Admin: 1001 }, (err, results) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Roles updated:', results);
  }
});