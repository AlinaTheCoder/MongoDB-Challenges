/* 
Update the GPA of student with studentId "STU001" to 3.8.
*/

import StudentModel from "../../../models/Student.js";
async function challenge14() {
  try {
    const result = await StudentModel.findByIdAndUpdate(
      // _id
      "68c12a91d4fc5ff6b3b0e3b1",
      //   update
      {
        gpa: 3.8,
      },
      {
        //   return me the updated document
        new: true,
        // and also projection
        projection: { firstName: 1, lastName: 1, email: 1, gpa: 1 },
      }
    );

    if (!result) {
      console.log("not found with id");
    } else {
      console.log("result is :", JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`Error while challenge 14: ${error.message}`);
  }
}
export default challenge14;
