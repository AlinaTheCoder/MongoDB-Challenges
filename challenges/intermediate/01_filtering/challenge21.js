/* 
Find all students who are either from "Computer Science" or "Mathematics" department and have GPA above 3.0.
*/

import StudentModel from "../../../models/Student.js";
async function challenge21() {
  try {
    const result = await StudentModel.find({
      department: { $in: ["Computer Science", "Mathematics"] },
      gpa: { $gt: 3.0 },
    });

    if (result.length === 0) {
      console.log(
        `No Student find with department computer science or maths and gpa above 3.0!`
      );
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge 21: ${error.message}`);
  }
}

export default challenge21;
