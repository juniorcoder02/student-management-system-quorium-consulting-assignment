const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.get("/students", studentController.getStudents); //retrieve all students
router.post("/students", studentController.addStudent); //Add new student
router.get("/students/:id",studentController.getStudent); //Retrieve details of a specific student
router.get("/dashboard/stats",studentController.getStats); //Retrieve dashboard statistics

module.exports = router;