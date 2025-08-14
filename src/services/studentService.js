const { getStudents, addStudent } = require("../data/student");

function getAllStudents() { // fetch all the students
  return getStudents();
}

function getStudentById(id) { // fetch a student by id
  return getStudents().find((s) => s.id == id);
}

function createStudent(studentData) { // create a new student
  const newStudent = { id: Date.now(), ...studentData };
  addStudent(newStudent);
  return newStudent;
}

function getDashboardStats() { // get stats for dashboard
  const students = getStudents();
  return {
    totalStudents: students.length,
    activeStudents: students.filter((s) => s.status == "Active").length,
    inactiveStudents: students.filter((s) => s.status == "Inactive").length,
  };
}
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    getDashboardStats
}