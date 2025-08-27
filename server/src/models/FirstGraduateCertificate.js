import mongoose from "mongoose";

const FirstGraduateCertificateSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true },
    dob: { type: String, required: true },
    gender: { type: String, required: true },
    fatherName: { type: String, required: true },
    motherName: { type: String, required: true },
    fatherOccupation: { type: String, required: true },
    motherOccupation: { type: String, required: true },
    address: { type: String, required: true },
    aadhaar: { type: String, required: true },
    mobile: { type: String, required: true },
    community: { type: String, required: true },
    education: { type: String, required: true },
    familyGraduates: { type: String, required: true },

    aadhaarFilePath: { type: String },
    communityFilePath: { type: String },
    educationFilePath: { type: String },
    affidavitFilePath: { type: String },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("FirstGraduateCertificate", FirstGraduateCertificateSchema);


