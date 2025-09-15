/* 
Find students whose emergency contact relationship is "Parent" or "Guardian".
*/

import StudentModel from "../../../models/Student.js";
async function challenge33() {
  try {
    const result = await StudentModel.find({
      "emergencyContact.relationship": { $in: ["Parent", "Guardian"] },
    });
    if (result.length === 0) {
      console.log(`No result found`);
    } else {
      console.log(`Result is: `, JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`Error while challenge33: ${error.message}`);
  }
}

export default challenge33;
