import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

import birthCertificateRouter from "./routes/birthCertificate.js";
import deathCertificateRouter from "./routes/deathCertificate.js";
import communityCertificateRouter from "./routes/communityCertificate.js";
import firstGraduateCertificateRouter from "./routes/firstGraduateCertificate.js";
import incomeCertificateRouter from "./routes/incomeCertificate.js";
import nativityCertificateRouter from "./routes/nativityCertificate.js";
import taxesRouter from "./routes/taxes.js";
import grievancesRouter from "./routes/grievances.js";
import adminRouter from "./routes/admin.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve uploads statically if needed
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Routes
app.use("/api/birth-certificate", birthCertificateRouter);
app.use("/api/death-certificate", deathCertificateRouter);
app.use("/api/community-certificate", communityCertificateRouter);
app.use("/api/first-graduate-certificate", firstGraduateCertificateRouter);
app.use("/api/income-certificate", incomeCertificateRouter);
app.use("/api/nativity-certificate", nativityCertificateRouter);
app.use("/api/taxes", taxesRouter);
app.use("/api/grievances", grievancesRouter);
app.use("/api/admin", adminRouter);

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/municipality";

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });


