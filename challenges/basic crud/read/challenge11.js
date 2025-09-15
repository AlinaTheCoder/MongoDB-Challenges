/* 
Find all courses taught by instructors whose names contain "Dr.".
*/
import CourseModel from "../../../models/Course.js";
async function challenge11() {
  try {
    const result = await CourseModel.find({
      instructor: { $regex: /Dr/i },
    });

    if (result.length === 0) {
      console.log("No result found");
    } else {
      console.log("Matching courses:", JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`Error while Challenge11: ${error.message}`);
  }
}

export default challenge11;
