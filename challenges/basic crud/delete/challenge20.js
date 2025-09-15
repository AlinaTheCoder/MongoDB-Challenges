/*  
Delete all courses that have 0 current enrollment and are not active.
*/

import CourseModel from "../../../models/Course.js";
async function challenge20(params) {
  try {
    const result = await CourseModel.deleteMany({
      currentEnrollment: 0,
      isActive: false,
    });

    if (result.deletedCount === 0) {
      console.log(`No such course found with mentioned condition `);
    } else {
      console.log(`Successfull Deletion: `, JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`Error while Challenge 20: ${error.message}`);
  }
}
export default challenge20;
