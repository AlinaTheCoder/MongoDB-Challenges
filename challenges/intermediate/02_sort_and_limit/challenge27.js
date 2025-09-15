/* 
Find the 10 most recently enrolled students (use createdAt field).
*/

import EnrollmentModel from "../../../models/Enrollment.js";
async function challenge27() {
  try {
    const result = await EnrollmentModel.find()
      .sort({ createdAt: -1 })
      .limit(10);
    if (result.length === 0) {
      console.log(`No Result found.`);
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge27: ${error.message}`);
  }
}

export default challenge27;
