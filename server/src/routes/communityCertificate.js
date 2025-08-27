import { Router } from "express";
import CommunityCertificate from "../models/CommunityCertificate.js";
import { upload } from "./_upload.js";

const router = Router();

const uploadFields = upload.fields([
  { name: "aadhaarFile", maxCount: 1 },
  { name: "addressProof", maxCount: 1 },
  { name: "parentCommunityCert", maxCount: 1 },
  { name: "birthOrSchoolCert", maxCount: 1 },
]);

router.post("/", uploadFields, async (req, res) => {
  try {
    const f = req.files || {};
    const newDoc = await CommunityCertificate.create({
      ...req.body,
      aadhaarFilePath: f.aadhaarFile?.[0]?.filename,
      addressProofPath: f.addressProof?.[0]?.filename,
      parentCommunityCertPath: f.parentCommunityCert?.[0]?.filename,
      birthOrSchoolCertPath: f.birthOrSchoolCert?.[0]?.filename,
      status: "pending",
    });
    return res.status(201).json({ ok: true, id: newDoc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


