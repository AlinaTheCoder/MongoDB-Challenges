/* 
Delete all enrollments where the grade is "F".
*/

import EnrollmentModel from "../../../models/Enrollment.js";
async function challenge18() {
  try {
    const result = await EnrollmentModel.deleteMany({ grade: "F" });
    if (result.deletedCount === 0) {
      console.log("No students found with grade F");
    } else {
      console.log(
        "Deleted all the students with grade F:",
        JSON.stringify(result, null, 2)
      );
    }
  } catch (error) {
    console.log(`Error while challenge 18 is: ${error.message}`);
  }
}
export default challenge18;
