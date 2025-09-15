/* 
Update all students' email addresses to lowercase using MongoDB operators.
*/

import StudentModel from "../../../models/Student.js";
async function challenge34() {
  try {
    const students = await StudentModel.find({});
    for (const student of students) {
      student.email = student.email.toLowerCase();
      await student.save();
      console.log(`Emails converted to lowecase!`);
    }
  } catch (error) {
    console.log(`Error while challenge34: ${error.message}`);
  }
}

export default challenge34;
