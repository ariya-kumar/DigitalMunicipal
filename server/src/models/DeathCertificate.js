import mongoose from "mongoose";

const DeathCertificateSchema = new mongoose.Schema(
  {
    deceasedName: { type: String, required: true },
    dod: { type: String, required: true },
    placeOfDeath: { type: String, required: true },
    cause: { type: String },
    informant: { type: String, required: true },
    relationship: { type: String, required: true },
    address: { type: String, required: true },
    contact: { type: String, required: true },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("DeathCertificate", DeathCertificateSchema);


