/* 
Find all students from the "Computer Science" department.
*/

import StudentModel from "../../../models/Student.js";
async function challenge06() {
  try {
    // if i only want to get only specific fields then add second params as well in the find that you want to have
    // id will be automatically get added to id by mongoose
    const result = await StudentModel.find(
      { department: "Computer Science" },
      "firstName lastName email"
    );
    console.log(
      `All the students with the Computer science department are: ${JSON.stringify(
        result,
        null,
        2
      )}`
    );
  } catch (error) {
    console.log(`error while challenge06 is: ${error.message}`);
  }
}

export default challenge06;
