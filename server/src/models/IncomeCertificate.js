import mongoose from "mongoose";

const IncomeCertificateSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true },
    dob: { type: String, required: true },
    gender: { type: String, required: true },
    fatherName: { type: String, required: true },
    motherName: { type: String, required: true },
    address: { type: String, required: true },
    aadhaar: { type: String, required: true },
    mobile: { type: String, required: true },
    occupation: { type: String, required: true },
    annualIncome: { type: Number, required: true },

    aadhaarFilePath: { type: String },
    rationFilePath: { type: String },
    salaryFilePath: { type: String },
    communityFilePath: { type: String },
    residenceFilePath: { type: String },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("IncomeCertificate", IncomeCertificateSchema);


