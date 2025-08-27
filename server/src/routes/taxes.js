import { Router } from "express";
import crypto from "crypto";
import Razorpay from "razorpay";
import TaxPayment from "../models/TaxPayment.js";

const router = Router();

// Create Razorpay order for a tax payment
router.post("/create-order", async (req, res) => {
  try {
    const { type, identifiers, billMonth, period, dueDate, amount, lateFee, paymentMethod } = req.body;
    if (!type || !dueDate || !amount || !paymentMethod) {
      return res.status(400).json({ ok: false, error: "Missing required fields" });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const totalAmountPaise = Math.round((Number(amount) + Number(lateFee || 0)) * 100);
    const order = await razorpay.orders.create({
      amount: totalAmountPaise,
      currency: "INR",
      receipt: `tax_${Date.now()}`,
    });

    const doc = await TaxPayment.create({
      type,
      identifiers,
      billMonth,
      period,
      dueDate,
      amount: Number(amount),
      lateFee: Number(lateFee || 0),
      paymentMethod,
      orderId: order.id,
      status: "created",
    });

    return res.status(201).json({ ok: true, orderId: order.id, amount: totalAmountPaise, currency: "INR", id: doc._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

// Verify Razorpay payment
router.post("/verify", async (req, res) => {
  try {
    const { paymentId, orderId, signature, id } = req.body;
    if (!paymentId || !orderId || !signature || !id) {
      return res.status(400).json({ ok: false, error: "Missing verification fields" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(orderId + "|" + paymentId)
      .digest("hex");

    const isValid = expectedSignature === signature;
    const newStatus = isValid ? "paid" : "failed";

    const updated = await TaxPayment.findByIdAndUpdate(
      id,
      { paymentId, signature, status: newStatus },
      { new: true }
    );
    if (!updated) return res.status(404).json({ ok: false, error: "Payment record not found" });

    return res.json({ ok: true, verified: isValid });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ ok: false, error: err.message });
  }
});

export default router;


