import { Schema, model } from "mongoose";
const courseSchema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    credits: { type: Number, required: true, min: 1, max: 6 },
    department: { type: String, required: true },
    instructor: { type: String, required: true },
    maxStudents: { type: Number, default: 30 },
    currentEnrollment: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    prerequisites: [String], // Array of course IDs
    schedule: {
      days: [String], // e.g., ['Monday', 'Wednesday', 'Friday']
      time: String, // e.g., '09:00-10:30'
      room: String,
    },
  },
  { timestamps: true }
);

const courseModel = model("courses", courseSchema);
export default courseModel;