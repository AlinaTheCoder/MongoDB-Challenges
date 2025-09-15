/* 
Get all courses sorted by department name, then by course title.
*/
import CourseModel from "../../../models/Course.js";

async function challenge28() {
  try {
    const result = await CourseModel.find().sort({ department: 1, title: 1 });
    if (result.length === 0) {
      console.log(`No Result found.`);
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge28: ${error.message}`);
  }
}

export default challenge28;
