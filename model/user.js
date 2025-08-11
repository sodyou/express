/* const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    roles: {
        User: {
            type: Number,
            default: 2001
        },
        Editor: Number,
        Admin: Number
    },
    password: {
        type: String,
        required: true
    },
    refreshToken: String
});

module.exports = mongoose.model('User', userSchema); */

const mysql = require('mysql2');

// Set up the MySQL connection
/* const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Your MySQL username
  password: '', // Your MySQL password (if any)
  database: 'your_database_name' // The database name
});

// Connect to the MySQL database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL');
}); */

// Function to create a new user
const createUser = (username, password, roles = { User: 2001 }) => {
  // Prepare the roles object to be stored as JSON
  const rolesJSON = JSON.stringify(roles);

  // Insert the user into the MySQL table
  const query = `INSERT INTO users (username, password, roles) VALUES (?, ?, ?)`;

  db.execute(query, [username, password, rolesJSON], (err, results) => {
    if (err) {
      console.error('Error inserting user:', err);
      return;
    }
    console.log('User created:', results);
  });
};

// Function to get a user by username
const getUserByUsername = (username, callback) => {
  const query = 'SELECT * FROM users WHERE username = ?';

  db.execute(query, [username], (err, results) => {
    if (err) {
      console.error('Error fetching user:', err);
      return callback(err);
    }
    callback(null, results[0]); // Return the first user that matches
  });
};

// Function to update a user's roles
const updateUserRoles = (username, newRoles, callback) => {
  const query = 'UPDATE users SET roles = ? WHERE username = ?';
  const rolesJSON = JSON.stringify(newRoles);

  db.execute(query, [rolesJSON, username], (err, results) => {
    if (err) {
      console.error('Error updating user roles:', err);
      return callback(err);
    }
    callback(null, results);
  });
};

// Exporting the functions for use elsewhere
module.exports = {
  createUser,
  getUserByUsername,
  updateUserRoles
};
