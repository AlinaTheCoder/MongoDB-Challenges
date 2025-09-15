/* 
Find enrollments and show calculated field: whether attendance is "Good" (>80%), "Average" (60-80%), or "Poor" (<60%).
*/

import EnrollmentModel from "../../../models/Enrollment.js";
async function challenge35() {
  try {
   const result = await EnrollmentModel.find(
  {},
  { student_id: 1, course_id: 1, semester: 1, attendance: 1 }
);

result.forEach((enrollment) => {
  let category =
    enrollment.attendance > 80
      ? "Good"
      : enrollment.attendance >= 60
      ? "Average"
      : "Poor";
  console.log(
    `${enrollment.student_id}: ${enrollment.attendance}% (${category})`
  );
});
  } catch (error) {
    console.log(`Error while challenge35: ${error.message}`);
  }
}

export default challenge35;
