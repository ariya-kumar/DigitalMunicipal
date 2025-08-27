import mongoose from "mongoose";

const BirthCertificateSchema = new mongoose.Schema(
  {
    childName: { type: String, required: true },
    dob: { type: String, required: true },
    gender: { type: String, required: true },
    placeOfBirth: { type: String, required: true },
    fatherName: { type: String, required: true },
    fatherAadhaar: { type: String },
    motherName: { type: String, required: true },
    motherAadhaar: { type: String },
    address: { type: String, required: true },
    presentAddress: { type: String },
    contact: { type: String, required: true },
    email: { type: String },
    informantName: { type: String, required: true },
    relation: { type: String, required: true },

    birthProofPath: { type: String },
    addressProofPath: { type: String },
    idProofPath: { type: String },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("BirthCertificate", BirthCertificateSchema);


