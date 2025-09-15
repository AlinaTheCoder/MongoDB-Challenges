/* 
Find students who live in "California" state (nested field query).
*/

import StudentModel from "../../../models/Student.js";
async function challenge13() {
  try {
    const result = await StudentModel.find(
      {
        "address.state": "California",
      },
      { firstName: 1, lastName: 1, email: 1, _id: 0 }
    );
    if (result.length === 0) {
      console.log("No students found ");
    } else {
      console.log("Matching students:", JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`Error while challenge13: ${error.message}`);
  }
}

export default challenge13;
