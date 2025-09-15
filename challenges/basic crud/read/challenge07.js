/* 
Find all courses that have more than 20 maximum students.
*/
//  as i do have currentEnrollment field in my courses collection so i could easily get the answer
//  currentEnrollment > 20
import CourseModel from "../../../models/Course.js";
async function challenge07() {
  try {
    // const result = await CourseModel.find().where('currentEnrollment').gt(20);
    // what if i only want to get the title of course, (remeber that 1st argument is filteration object so here empty ,and the 2nd argument is what i want to have specific fields if i want)
    const result = await CourseModel.find({}, "title").gt(
      "currentEnrollment",
      20
    );
    // in api also handle what if nothing is there in result like no course found with the enrollments gt 20 but for now ok
    console.log(
      `${
        result
          ? JSON.stringify(result, null, 2)
          : `no course found with enrollment creater then 20!`
      }`
    );
  } catch (error) {
    console.log(`error while challenge07 is: ${error.message}`);
  }
}

export default challenge07;
