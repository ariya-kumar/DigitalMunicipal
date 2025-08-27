import { Router } from "express";
import NativityCertificate from "../models/NativityCertificate.js";
import { upload } from "./_upload.js";

const router = Router();

const uploadFields = upload.fields([
  { name: "aadhaarFile", maxCount: 1 },
  { name: "birthProofFile", maxCount: 1 },
  { name: "residenceProofFile", maxCount: 1 },
  { name: "parentDocsFile", maxCount: 1 },
]);

router.post("/", uploadFields, async (req, res) => {
  try {
    const f = req.files || {};
    const newDoc = await NativityCertificate.create({
      ...req.body,
      aadhaarFilePath: f.aadhaarFile?.[0]?.filename,
      birthProofFilePath: f.birthProofFile?.[0]?.filename,
      residenceProofFilePath: f.residenceProofFile?.[0]?.filename,
      parentDocsFilePath: f.parentDocsFile?.[0]?.filename,
      status: "pending",
    });
    return res.status(201).json({ ok: true, id: newDoc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


