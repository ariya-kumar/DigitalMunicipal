import { Router } from "express";
import DeathCertificate from "../models/DeathCertificate.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const newDoc = await DeathCertificate.create({ ...req.body, status: "pending" });
    return res.status(201).json({ ok: true, id: newDoc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


