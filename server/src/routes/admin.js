import { Router } from "express";
import BirthCertificate from "../models/BirthCertificate.js";
import DeathCertificate from "../models/DeathCertificate.js";
import CommunityCertificate from "../models/CommunityCertificate.js";
import FirstGraduateCertificate from "../models/FirstGraduateCertificate.js";
import IncomeCertificate from "../models/IncomeCertificate.js";
import NativityCertificate from "../models/NativityCertificate.js";
import Grievance from "../models/Grievance.js";
import TaxPayment from "../models/TaxPayment.js";
import { sendEmail, buildDecisionEmail } from "../utils/mailer.js";

const router = Router();

async function notifyEmail(to, title, status, details) {
  if (!to) return;
  await sendEmail(to, title, buildDecisionEmail({ title, status, details }));
}

router.get("/list", async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit || 20), 100);
    const skip = Math.max(Number(req.query.skip || 0), 0);

    const [birth, death, community, firstGrad, income, nativity, grievances, taxes] = await Promise.all([
      BirthCertificate.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      DeathCertificate.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      CommunityCertificate.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      FirstGraduateCertificate.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      IncomeCertificate.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      NativityCertificate.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Grievance.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      TaxPayment.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    ]);

    return res.json({ ok: true, data: { birth, death, community, firstGrad, income, nativity, grievances, taxes } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: err.message });
  }
});

async function updateDocStatus(Model, id, status) {
  const doc = await Model.findByIdAndUpdate(id, { status }, { new: true });
  if (!doc) throw new Error("Not found");
  return doc;
}

router.post("/certificates/:type/:id/accept", async (req, res) => {
  try {
    const { type, id } = req.params;
    const map = {
      birth: BirthCertificate,
      death: DeathCertificate,
      community: CommunityCertificate,
      "first-graduate": FirstGraduateCertificate,
      income: IncomeCertificate,
      nativity: NativityCertificate,
    };
    const Model = map[type];
    if (!Model) return res.status(400).json({ ok: false, error: "Invalid type" });

    const updated = await updateDocStatus(Model, id, "accepted");

    const possibleEmail = updated.email || null;
    if (possibleEmail) {
      await notifyEmail(
        possibleEmail,
        "Certificate Request Update",
        "accepted",
        `Your ${type} certificate request has been approved.`
      );
    }
    return res.json({ ok: true, doc: updated });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

router.post("/certificates/:type/:id/decline", async (req, res) => {
  try {
    const { type, id } = req.params;
    const { reason } = req.body || {};
    const map = {
      birth: BirthCertificate,
      death: DeathCertificate,
      community: CommunityCertificate,
      "first-graduate": FirstGraduateCertificate,
      income: IncomeCertificate,
      nativity: NativityCertificate,
    };
    const Model = map[type];
    if (!Model) return res.status(400).json({ ok: false, error: "Invalid type" });

    const updated = await updateDocStatus(Model, id, "declined");
    const possibleEmail = updated.email || null;
    if (possibleEmail) {
      await notifyEmail(
        possibleEmail,
        "Certificate Request Update",
        "declined",
        `Your ${type} certificate request has been declined.${reason ? ` Reason: ${reason}` : ""}`
      );
    }
    return res.json({ ok: true, doc: updated });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

router.post("/grievances/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ ok: false, error: "Missing status" });
    const updated = await Grievance.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return res.status(404).json({ ok: false, error: "Not found" });

    if (updated.email && ["Resolved", "Declined"].includes(status)) {
      await notifyEmail(
        updated.email,
        "Grievance Update",
        status.toLowerCase(),
        `Your grievance regarding ${updated.subject} is marked as ${status}.`
      );
    }

    return res.json({ ok: true, doc: updated });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

router.post("/taxes/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ ok: false, error: "Missing status" });
    const updated = await TaxPayment.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return res.status(404).json({ ok: false, error: "Not found" });

    if (updated.email && ["declined", "refunded"].includes(status)) {
      await notifyEmail(
        updated.email,
        "Tax Payment Update",
        status,
        `Your ${updated.type} tax payment has been marked as ${status}.`
      );
    }

    return res.json({ ok: true, doc: updated });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;
