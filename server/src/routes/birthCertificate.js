import { Router } from "express";
import BirthCertificate from "../models/BirthCertificate.js";
import { upload } from "./_upload.js";

const router = Router();

const uploadFields = upload.fields([
  { name: "birthProof", maxCount: 1 },
  { name: "addressProof", maxCount: 1 },
  { name: "idProof", maxCount: 1 },
]);

router.post("/", uploadFields, async (req, res) => {
  try {
    const files = req.files || {};
    const newDoc = await BirthCertificate.create({
      ...req.body,
      birthProofPath: files.birthProof?.[0]?.filename,
      addressProofPath: files.addressProof?.[0]?.filename,
      idProofPath: files.idProof?.[0]?.filename,
      status: "pending",
    });
    return res.status(201).json({ ok: true, id: newDoc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


