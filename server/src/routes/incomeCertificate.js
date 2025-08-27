import { Router } from "express";
import IncomeCertificate from "../models/IncomeCertificate.js";
import { upload } from "./_upload.js";

const router = Router();

const uploadFields = upload.fields([
  { name: "aadhaarFile", maxCount: 1 },
  { name: "rationFile", maxCount: 1 },
  { name: "salaryFile", maxCount: 1 },
  { name: "communityFile", maxCount: 1 },
  { name: "residenceFile", maxCount: 1 },
]);

router.post("/", uploadFields, async (req, res) => {
  try {
    const f = req.files || {};
    const newDoc = await IncomeCertificate.create({
      ...req.body,
      aadhaarFilePath: f.aadhaarFile?.[0]?.filename,
      rationFilePath: f.rationFile?.[0]?.filename,
      salaryFilePath: f.salaryFile?.[0]?.filename,
      communityFilePath: f.communityFile?.[0]?.filename,
      residenceFilePath: f.residenceFile?.[0]?.filename,
      status: "pending",
    });
    return res.status(201).json({ ok: true, id: newDoc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


