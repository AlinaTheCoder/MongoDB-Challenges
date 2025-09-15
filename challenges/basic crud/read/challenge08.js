/* 
Find students whose GPA is greater than 3.5 and are currently active .
*/
//  very simple gpa is there in the students collection and also isActive (true/false) so have to check these two things

import StudentModel from "../../../models/Student.js";
async function challenge08() {
  try {
    // const result = await StudentModel.find({ isActive: true }).gt("gpa", 3.5);
    const result = await StudentModel.find({
      isActive: true,
      gpa: { $gt: 3.5 },
    });
    // in api also handle what if nothing is there in result like no course found with the enrollments gt 20 but for now ok
    console.log(
      `${
        result
          ? JSON.stringify(result, null, 2)
          : `no course found for above mentioned condition!`
      }`
    );
  } catch (error) {
    console.log(`error while challenge08 is: ${error.message}`);
  }
}

export default challenge08;
