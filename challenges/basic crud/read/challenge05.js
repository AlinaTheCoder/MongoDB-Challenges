/* 
Create a student with a complete address and emergency contact information.
*/

import StudentModel from "../../../models/Student.js";
async function challenge05() {
  try {
    const newStudent = {
      firstName: "Zara",
      lastName: "Atik",
      email: "zara.atik@university.edu",
      age: 25,
      department: "Electrical Engineering",
      enrollmentYear: 2018,
      address: {
        street: "Street Number 2",
        city: "Lahore",
        state: "Punjab",
        zipcode: "8403",
      },
      emergencyContact: {
        name: "Atik",
        relationship: "Father",
        phone: "03467823099",
      },
    };

    const result = await StudentModel.create(newStudent);

    console.log(`New Student Created with id: ${result._id}`);
  } catch (error) {
    console.log(`error while challenge05 is: ${error.message}`);
  }
}

export default challenge05;
