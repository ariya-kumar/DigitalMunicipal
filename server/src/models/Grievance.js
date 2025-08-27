import mongoose from "mongoose";

const GrievanceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, enum: ["gas", "water", "electricity", "cleanliness"], required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ["Pending", "In Progress", "Resolved", "Declined"], default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Grievance", GrievanceSchema);


