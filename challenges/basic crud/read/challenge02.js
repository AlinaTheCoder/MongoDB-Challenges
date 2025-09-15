/* 
Add a new course "Data Structures", 3 credits, taught by "Dr. Johnson", max 25 students
*/
//  as department is required so i must have to provide it while creating new course

import CourseModel from "../../models/Course.js";
async function challenge02() {
  try {
    const newCourse = {
      title: "Data Structures",
      credits: 3,
      department: "Computer Science",
      instructor: "Dr. Johnson",
      maxStudents: 25,
    };

    const result = await CourseModel.create(newCourse);

    console.log(`New Course Created with id: ${result._id}`);
  } catch (error) {
    console.log(`error while challenge02 is: ${error.message}`);
  }
}

export default challenge02;
