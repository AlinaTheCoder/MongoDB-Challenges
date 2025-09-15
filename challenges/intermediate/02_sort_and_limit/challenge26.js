/* 
Get top 5 students with highest GPA, sorted in descending order.
*/

import StudentModel from "../../../models/Student.js";
async function challenge26() {
  try {
    const result = await StudentModel.find().sort({ gpa: -1 }).limit(5);
    if (result.length === 0) {
      console.log(
        `No Result found for top 5 students with highest GPA, sorted in descending order.`
      );
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge26: ${error.message}`);
  }
}

export default challenge26;
