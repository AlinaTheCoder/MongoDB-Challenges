/* 
Create 3 students in one operation using insertMany() - make them from different departments.
*/

import StudentModel from "../../models/Student.js";
async function challenge03() {
  try {
    const result = await StudentModel.insertMany([
      {
        firstName: "Aman",
        lastName: "Mukhtar",
        email: "aman.mukhtar@university.edu",
        age: 23,
        department: "Computer Science",
        enrollmentYear: 2024,
      },
      {
        firstName: "Hamza",
        lastName: "Saith",
        email: "hamza.saith@university.edu",
        age: 20,
        department: "Software Engineering",
        enrollmentYear: 2021,
      },
      {
        firstName: "Zara",
        lastName: "Abas",
        email: "zara.abas@university.edu",
        age: 23,
        department: "Computer Science",
        enrollmentYear: 2024,
      },
    ]);

    console.log(`3 Students created with id's: ${result.map((s) => s._id)}`);
  } catch (error) {
    console.log(`error while challenge03 is: ${error.message}`);
  }
}

export default challenge03;
