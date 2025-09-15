/* 
Add a phone number to a specific student's record.
*/

import StudentModel from "../../../models/Student.js";

async function challenge16() {
  try {
    const result = await StudentModel.findByIdAndUpdate(
      "68c12a91d4fc5ff6b3b0e3b1",
      { $set: { phoneNumber: "03497877477" } }, // ✅ use $set
      {
        new: true,
        projection: { firstName: 1, lastName: 1, email: 1, phoneNumber: 1 },
      }
    );

    if (!result) {
      console.log(`No Student found with id 68c12a91d4fc5ff6b3b0e3b1!`);
    } else {
      console.log(
        "Updated Student with added phone number is:",
        JSON.stringify(result, null, 2)
      );
    }
  } catch (error) {
    console.log(`Error while challenge 16: ${error.message}`);
  }
}

export default challenge16;
