import { Schema, model } from "mongoose";
const enrollmentSchema = new Schema(
  {
    student_id: {
      type: Schema.Types.ObjectId,
      ref: "students",
    },
    course_id: {
      type: Schema.Types.ObjectId,
      ref: "courses",
    },
    semester: { type: String, required: true }, // e.g., 'Fall2024'
    grade: {
      type: String,
      enum: ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "F"],
    },
    enrollmentDate: { type: Date, default: Date.now },
    isCompleted: { type: Boolean, default: false },
    attendance: { type: Number, min: 0, max: 100 }, // Percentage
  },
  { timestamps: true }
);

const EnrollmentModel = model("enrollments", enrollmentSchema);
export default EnrollmentModel;
