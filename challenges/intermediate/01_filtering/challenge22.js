/* 
Find courses that have prerequisites and are currently active.
*/

import CourseModel from "../../../models/Course.js";
async function challenge22() {
  try {
    const result = await CourseModel.find({
      // have to check that there should be atleast one value in prerequisites array
      prerequisites: { $exists: true, $ne: [] },
      isActive: true,
    });
    if (result.length === 0) {
      console.log(
        `No course found with prerequisites and which is currently active`
      );
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge22: ${error.message}`);
  }
}

export default challenge22;
