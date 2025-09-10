/* 
Create a new student record for "John Smith" with email "john.smith@university.edu", age 20, Computer Science department, enrolled in 2024.
*/

import StudentModel from "../../models/Student.js";
async function challenge01() {
  try {
    const newStudent = {
      firstName: "Alina",
      lastName: "Mukhtar",
      email: "alina.mukhtar@university.edu",
      age: 20,
      department: "Computer Science",
      enrollmentYear: 2024,
    };
    //  await StudentModel.collection.dropIndex("studentId_1");   --> by mistake there was student id  in student schema so i had to drop it
    const result = await StudentModel.create(newStudent);

    /* 
 don't pass the whole student document   
  console.log(`New Created Student: ${result}`); */
    /* 
  just pass the created student's id
  */
    console.log(`New Student Created with id: ${result._id}`);
  } catch (error) {
    console.log(`error while challenge01 is: ${error.message}`);
  }
}

export default challenge01;
