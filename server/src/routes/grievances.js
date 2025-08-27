import { Router } from "express";
import Grievance from "../models/Grievance.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ ok: false, error: "Missing required fields" });
    }
    const doc = await Grievance.create({ name, email, subject, message });
    return res.status(201).json({ ok: true, complaintId: doc._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Grievance.findById(id);
    if (!doc) {
      return res.status(404).json({ ok: false, error: "Not found" });
    }
    return res.json({ ok: true, status: doc.status, grievance: doc });
  } catch (err) {
    console.error(err);
    return res.status(404).json({ ok: false, error: "Not found" });
  }
});

export default router;


