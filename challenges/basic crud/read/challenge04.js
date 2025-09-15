// to be checked by claude
/* 
Add an enrollment record for student "STU001" enrolling in course "CS101" for "Fall2024" semester.
*/
// i think that also i have to aslo change the currentEnrollment in courses collection but how

import EnrollmentModel from "../../../models/Enrollment.js";
import courseModel from "../../../models/Course.js";

async function challenge04() {
  try {
    const newEnrollment = {
      student_id: "68c12a91d4fc5ff6b3b0e3b1",
      course_id: "68c130c603a4e8924b15b281",
      semester: "Fall2024",
    };
    await courseModel.findByIdAndUpdate("68c130c603a4e8924b15b281", {
      $inc: { currentEnrollment: 1 },
    });
    const result = await EnrollmentModel.create(newEnrollment);
    console.log(
      `New Enrollment Created Succesfully withe Enrollment id: ${result._id}`
    );
  } catch (error) {
    console.log(`error while challenge04 is: ${error.message}`);
  }
}

export default challenge04;
