/* 
Increment the currentEnrollment count by 1 for course "CS101".
*/

import CourseModel from "../../../models/Course.js";
async function challenge17() {
  try {
    const result = await CourseModel.findByIdAndUpdate(
      "68c1568532a30b2e010f6f36",
      { $inc: { currentEnrollment: 1 } }, // ✅ use $inc
      {
        new: true,
        projection: { title: 1, department: 1, currentEnrollment: 1 },
      }
    );

    if (!result) {
      console.log(`No Course Found with the id 68c1568532a30b2e010f6f36!`);
    } else {
      console.log(
        "Incremented the result count: ",
        JSON.stringify(result, null, 2)
      );
    }
  } catch (error) {
    console.log(`Error while challenge 17: ${error.message}`);
  }
}
export default challenge17;
