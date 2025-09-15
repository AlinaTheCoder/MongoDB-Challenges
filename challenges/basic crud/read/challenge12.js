/* 
Get only the first name, last name, and email of all students (use projection).
*/

//  very simple halwa hai ye tou
import StudentModel from "../../../models/Student.js";
async function challenge12() {
  try {
    const result = await StudentModel.find(
      {},
      { firstName: 1, lastName: 1, email: 1, _id: 0 }
    );
    if (result.length === 0) {
      console.log("No students found ");
    } else {
      console.log("Matching students:", JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`Error while Challenge12: ${error.message}`);
  }
}

export default challenge12;
