/* 
Find students whose first name starts with "A" and are enrolled after 2022.
*/
// very simple have to check two things first name and enrollmentYear from the students collection
import StudentModel from "../../../models/Student.js";

async function challenge10() {
  try {
    const result = await StudentModel.find({
      firstName: { $regex: /^A/, $options: "i" },
      enrollmentYear: { $gt: 2022 },
    });

    if (result.length === 0) {
      console.log(
        "No students found with first name starting with A and enrolled after 2022."
      );
    } else {
      console.log("Matching students:", JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.log(`error while challenge10 is: ${error.message}`);
  }
}

export default challenge10;
