
const express = require('express');
const router = express.Router();
const employeesController = require('../../controllers/employeeController');
const ROLES_LIST = require('../../config/roles_list');
const verifyRoles = require('../../middleware/verifyRoles');
/* const verifyJWT = require('../../middleware/verifyJWT') */
router.route('/')
    /* .get(verifyJWT,employeesController.getAllEmployees) */
    .get(employeesController.getAllEmployees)
    .post(verifyRoles(ROLES_LIST.Admin,ROLES_LIST.Editor),employeesController.createNewEmployee)
    .put(verifyRoles(ROLES_LIST.Admin,ROLES_LIST.Editor),employeesController.updateEmployee)
    .delete(verifyRoles(ROLES_LIST.Admin),employeesController.deleteEmployee);

router.route('/:id')
    .get(employeesController.getEmployee);

module.exports = router;











/* const express = require('express')
const router = express.Router()
const path = require('path')
const data = {}
data.employee = require('../../model/employee.json') 

router.route('/')
     .get((req,res) => {
        res.json(data.employee)
     })
     .post((req,res) =>  {
       res.json({
           "firstname": req.body.firstname,
           "lastname": req.body.firstname
    
     })
    })

     .put((req,res) => {
        res.json({
            "firstname": req.body.firstname,
            "lastname": req.body.firstname
        })
   })
   .delete((req,res) => {
        res.json({
            "id": req.body.id
        })
   })

   router.route('/:id')
      .get((req,res) => {
        res.json({
            "id": req.params.id
        })
      })

     module.exports = router */