/* 
Find students enrolled between 2020 and 2023 (inclusive) and have a phone number.
*/
//  {$gte : 2020}
// {$lte: 2023}
import StudentModel from "../../../models/Student.js";
async function challenge23() {
  try {
    const result = await StudentModel.find({
      enrollmentYear: { $gte: 2020, $lte: 2023 },
      phoneNumber: { $exists: true, $ne: null },
    });
    if (result.length === 0) {
      console.log(
        `No Studend found who's enrolled between 2020 and 2023 (inclusive) and have a phone number.`
      );
    } else {
      console.log(`Result is : ${JSON.stringify(result, null, 2)}`);
    }
  } catch (error) {
    console.log(`Error while challenge23: ${error.message}`);
  }
}

export default challenge23;
