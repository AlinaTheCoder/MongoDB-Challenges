/* 
Remove the student with email "temp@university.edu".
*/

import StudentModel from "../../../models/Student.js";
async function challenge19() {
  try {
    const result = await StudentModel.findOneAndDelete({
      email: "temp@university.edu",
    });
    if (!result) {
      console.log("No students found with email temp@university.edu");
    } else {
      console.log(
        "Removed the student with email temp@university.edu:",
        JSON.stringify(result, null, 2)
      );
    }
  } catch (error) {
    console.log(`Error while challenge 18 is: ${error.message}`);
  }
}
export default challenge19;
