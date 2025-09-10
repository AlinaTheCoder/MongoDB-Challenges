import { Schema, model } from "mongoose";

const studentSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number, required: true },
    department: { type: String, required: true },
    enrollmentYear: { type: Number, required: true },
    gpa: { type: Number, min: 0, max: 4.0 },
    isActive: { type: Boolean, default: true },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
    },
    phoneNumber: String,
    emergencyContact: {
      name: String,
      relationship: String,
      phone: String,
    },
  },
  { timestamps: true }
);

const studentModel = model("students", studentSchema);
export default studentModel;
