import { Router } from "express";
import FirstGraduateCertificate from "../models/FirstGraduateCertificate.js";
import { upload } from "./_upload.js";

const router = Router();

const uploadFields = upload.fields([
  { name: "aadhaarFile", maxCount: 1 },
  { name: "communityFile", maxCount: 1 },
  { name: "educationFile", maxCount: 1 },
  { name: "affidavitFile", maxCount: 1 },
]);

router.post("/", uploadFields, async (req, res) => {
  try {
    const f = req.files || {};
    const newDoc = await FirstGraduateCertificate.create({
      ...req.body,
      aadhaarFilePath: f.aadhaarFile?.[0]?.filename,
      communityFilePath: f.communityFile?.[0]?.filename,
      educationFilePath: f.educationFile?.[0]?.filename,
      affidavitFilePath: f.affidavitFile?.[0]?.filename,
      status: "pending",
    });
    return res.status(201).json({ ok: true, id: newDoc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


