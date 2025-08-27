import mongoose from "mongoose";

const CommunityCertificateSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true },
    fatherName: { type: String, required: true },
    dob: { type: String, required: true },
    gender: { type: String, required: true },
    religion: { type: String, required: true },
    community: { type: String, required: true },
    caste: { type: String, required: true },
    address: { type: String, required: true },
    presentAddress: { type: String },
    aadhaar: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String },
    district: { type: String, required: true },
    taluk: { type: String, required: true },
    village: { type: String, required: true },

    aadhaarFilePath: { type: String },
    addressProofPath: { type: String },
    parentCommunityCertPath: { type: String },
    birthOrSchoolCertPath: { type: String },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("CommunityCertificate", CommunityCertificateSchema);


