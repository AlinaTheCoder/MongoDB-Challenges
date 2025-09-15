/* 
Find the oldest 3 students (by age) from each department.
*/
// i'm skipping this question for now becuase it requires aggregation pipline to be used
import StudentModel from "../../../models/Student.js";
async function challenge29() {
  try {
    const result = await StudentModel.find()
      .sort({
        age: -1,
      })
      .limit(3);
    if (result.length === 0) {
      console.log(`No Result found.`);
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge29: ${error.message}`);
  }
}

export default challenge29;
