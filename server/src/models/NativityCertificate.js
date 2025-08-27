import mongoose from "mongoose";

const NativityCertificateSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true },
    dob: { type: String, required: true },
    birthPlace: { type: String, required: true },
    currentAddress: { type: String, required: true },
    permanentAddress: { type: String, required: true },
    aadhaar: { type: String, required: true },
    mobile: { type: String, required: true },

    aadhaarFilePath: { type: String },
    birthProofFilePath: { type: String },
    residenceProofFilePath: { type: String },
    parentDocsFilePath: { type: String },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("NativityCertificate", NativityCertificateSchema);


