/* 
Get all courses but exclude the description and prerequisites fields.
*/

import CourseModel from "../../../models/Course.js";

async function challenge32() {
  try {
    const result = await CourseModel.find(
      {}, // filter
      { description: 0, prerequisites: 0 } // project , i don't want to have these
    );

    console.log(
      result.length === 0
        ? `No result found`
        : `Result is: ${JSON.stringify(result, null, 2)}`
    );
  } catch (error) {
    console.log(`Error while challenge32: ${error.message}`);
  }
}

export default challenge32;
