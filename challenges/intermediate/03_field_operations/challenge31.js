/* 
Find all students and return only their full name (combine firstName + lastName) and email.
*/
import StudentModel from "../../../models/Student.js";
async function challenge31() {
  try {
    const result = await StudentModel.find(
      {},
      { firstName: 1, lastName: 1, email: 1 }
    );

    const formated = result.map((student) => {
      return {
        fullName: `${student.firstName} ${student.lastName}`,
        email: student.email,
      };
    });
    console.log(
      formated.length === 0
        ? `No result found`
        : `Result is: ${JSON.stringify(formated, null, 2)}`
    );
  } catch (error) {
    console.log(`Error while challenge31: ${error.message}`);
  }
}

export default challenge31;
