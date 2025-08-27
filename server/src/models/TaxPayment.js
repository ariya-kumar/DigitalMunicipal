import mongoose from "mongoose";

const TaxPaymentSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["electricity", "gas", "land", "property", "water"], required: true },
    identifiers: { type: Object, default: {} },
    email: { type: String },
    billMonth: { type: String },
    period: { type: String },
    dueDate: { type: String, required: true },
    amount: { type: Number, required: true },
    lateFee: { type: Number, default: 0 },
    paymentMethod: { type: String, required: true },
    // Razorpay fields
    orderId: { type: String },
    paymentId: { type: String },
    signature: { type: String },
    status: { type: String, enum: ["created", "paid", "failed", "refunded", "declined"], default: "created" },
  },
  { timestamps: true }
);

export default mongoose.model("TaxPayment", TaxPaymentSchema);


