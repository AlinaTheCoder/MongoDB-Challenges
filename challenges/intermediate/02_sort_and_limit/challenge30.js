/* 
Get courses with least current enrollment first, but only show active courses.
*/
import CourseModel from "../../../models/Course.js";
async function challenge30() {
  try {
    const result = await CourseModel.find({ isActive: true }).sort({
      currentEnrollment: 1,
    });
    console.log(
      result.length === 0
        ? "No Result found."
        : `Result is : ${JSON.stringify(result, null, 2)}`
    );
  } catch (error) {
    console.log(`Error while challenge30: ${error.message}`);
  }
}

export default challenge30;
