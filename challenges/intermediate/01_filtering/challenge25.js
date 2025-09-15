/* 
Find courses that are scheduled on "Monday" and have available spots (currentEnrollment < maxStudents).
*/
import CourseModel from "../../../models/Course.js";
async function challenge25() {
  try {
    const result = await CourseModel.find({
      // check for schedule on monday
      "schedule.days": "Monday",
      // available spots
      $expr: { $lt: ["$currentEnrollment", "$maxStudents"] },
    });
    if (result.length === 0) {
      console.log(
        `No courses that are scheduled on "Monday" and have available spots (currentEnrollment < maxStudents).`
      );
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge25: ${error.message}`);
  }
}

export default challenge25;
