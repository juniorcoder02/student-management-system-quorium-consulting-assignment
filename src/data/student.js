let students = []; // in memory database

module.exports = {
  getStudents: () => {
    // return all the students
    if (students.length == 0) {
      throw new Error("No students found");
    }
    return students;
  },
  setStudents: (newStudents) => {
    // set the students
    students = newStudents;
  },
  addStudent: (student) => {
    // add a student to the in memory database

    students.push(student);
  },
};
