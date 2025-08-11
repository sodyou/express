/* const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const employeesSchema = new Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Employees', employeesSchema); */

// Define function to insert a new employee
function addEmployee(firstname, lastname) {
    const query = 'INSERT INTO employees (firstname, lastname) VALUES (?, ?)';
    connection.query(query, [firstname, lastname], (err, results) => {
      if (err) {
        console.error('Error inserting employee: ', err);
      } else {
        console.log('Employee added:', results);
      }
    });
  }