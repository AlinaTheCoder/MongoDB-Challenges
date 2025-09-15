/* 
Update all students from "Physics" department to have isActive status as false.
*/

import StudentModel from "../../../models/Student.js";
async function challenge15() {
  try {
    const result = await StudentModel.updateMany(
      { department: "Physics" }, // filter
      { $set: { isActive: false } } // update
    );

    if (!result) {
      console.log(
        `No Student found with Physics department to update it's isActive status`
      );
    } else {
      console.log(`Result is: `, result);
    }
  } catch (error) {
    console.log(`Error while challenge 15: ${error.message}`);
  }
}
export default challenge15;
