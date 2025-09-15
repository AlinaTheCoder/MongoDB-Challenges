/* 
Find all enrollments for the "Fall2024" semester.
*/
import EnrollmentModel from "../../../models/Enrollment.js";
async function challenge09() {
  try {
    // again if you want to have some specific fields only then you can specify them in the 2nd argument of the find method
    const result = await EnrollmentModel.find({ semester: "Fall2024" });
    // also do check if result is empty and display it in proper format
    console.log(result);
  } catch (error) {
    console.log(`error while challenge09 is: ${error.message}`);
  }
}

export default challenge09;
