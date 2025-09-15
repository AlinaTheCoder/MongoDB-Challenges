/* 
Find all enrollments where the student is either completed the course OR has attendance above 80%.
*/

import EnrollmentModel from "../../../models/Enrollment.js";
async function challenge24() {
  try {
    const result = await EnrollmentModel.find({
      $or: [{ isCompleted: true }, { attendance: { $gt: 80 } }],
    });

    if (result.length === 0) {
      console.log(
        `No enrollments where the student is either completed the course OR has attendance above 80%.`
      );
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge24: ${error.message}`);
  }
}

export default challenge24;
