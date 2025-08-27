import React, { useState } from "react";
import api from "../../utils/api";

function PropertyTaxForm() {
  const [dueDate, setDueDate] = useState("");
  const [amount, setAmount] = useState(0);
  const [lateFee, setLateFee] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // Handle due date check
  const handleDueDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    setDueDate(e.target.value);

    const today = new Date();
    if (selectedDate < today) {
      setLateFee(200); // Example: ₹200 late fee for property tax
    } else {
      setLateFee(0);
    }
  };

  // Handle amount update
  const handleAmountChange = (e) => {
    setAmount(parseFloat(e.target.value) || 0);
  };

  return (
    <div className="page-container">
      <h1>Property Tax Payment</h1>
      <div className="contact-card">
        <form onSubmit={async (e) => {
          e.preventDefault();
          setSubmitting(true);
          setMessage("");
          try {
            const form = e.target;
            const payload = {
              type: "property",
              identifiers: {
                ownerName: form.ownerName.value,
                mobile: form.mobile.value,
                propertyId: form.propertyId.value,
                wardNo: form.wardNo.value,
                doorNo: form.doorNo.value,
                address: form.address.value,
              },
              period: form.period.value,
              dueDate: form.dueDate.value,
              amount: Number(form.amount.value),
              lateFee,
              paymentMethod: form.paymentMethod.value,
            };
            const res = await api.post("/api/taxes/create-order", payload);
            const { orderId, amount: amountPaise, id } = res.data;

            const rzp = new window.Razorpay({
              key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_yourkeyid",
              amount: amountPaise,
              currency: "INR",
              name: "Municipality",
              description: `Property Tax Payment`,
              order_id: orderId,
              handler: async function (response) {
                try {
                  const verifyRes = await api.post("/api/taxes/verify", {
                    paymentId: response.razorpay_payment_id,
                    orderId: response.razorpay_order_id,
                    signature: response.razorpay_signature,
                    id,
                  });
                  if (verifyRes.data.verified) {
                    setMessage("Payment successful and verified!");
                    form.reset();
                    setAmount(0);
                    setLateFee(0);
                  } else {
                    setMessage("Payment verification failed.");
                  }
                } catch (err) {
                  setMessage("Payment verification error.");
                }
              },
              modal: { ondismiss: () => setMessage("Payment cancelled.") },
              prefill: { name: form.ownerName.value },
              theme: { color: "#3498db" },
            });
            rzp.open();
          } catch (err) {
            console.error(err);
            setMessage("Error saving payment. Please try again.");
          } finally {
            setSubmitting(false);
          }
        }}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="ownerName">Owner Full Name</label>
              <input id="ownerName" name="ownerName" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number</label>
              <input id="mobile" name="mobile" type="tel" required />
            </div>
            <div className="form-group full">
              <label htmlFor="propertyId">Property ID / Assessment No.</label>
              <input id="propertyId" name="propertyId" type="text" required />
            </div>
            <div className="form-group full">
              <label htmlFor="address">Property Address</label>
              <input id="address" name="address" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="wardNo">Ward No.</label>
              <input id="wardNo" name="wardNo" type="number" min="1" required />
            </div>
            <div className="form-group">
              <label htmlFor="doorNo">Door/House No.</label>
              <input id="doorNo" name="doorNo" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="period">Period</label>
              <select id="period" name="period" required>
                <option value="">Select a period</option>
                <option>Apr-Jun</option>
                <option>Jul-Sep</option>
                <option>Oct-Dec</option>
                <option>Jan-Mar</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="dueDate">Due Date</label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                required
                onChange={handleDueDateChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="amount">Payable Amount (₹)</label>
              <input
                id="amount"
                name="amount"
                type="number"
                min="0"
                step="0.01"
                required
                onChange={handleAmountChange}
              />
            </div>

            {/* Late Fee Info */}
            {lateFee > 0 && (
              <div className="form-group full">
                <p style={{ color: "red", fontWeight: "bold" }}>
                  ⚠️ Late Fee Applicable: ₹{lateFee}
                </p>
              </div>
            )}

            {/* Payment Method */}
            <div className="form-group full">
              <label htmlFor="paymentMethod">Select Payment Method</label>
              <select id="paymentMethod" name="paymentMethod" required>
                <option value="">-- Choose --</option>
                <option value="upi">UPI</option>
                <option value="debit">Debit Card</option>
                <option value="credit">Credit Card</option>
                <option value="netbanking">Net Banking</option>
                <option value="wallet">Wallet</option>
              </select>
            </div>
          </div>

          {/* Total Payable */}
          <div className="form-group full" style={{ marginTop: "1rem", fontWeight: "bold", fontSize: "1.1rem" }}>
            Total Payable: ₹{amount + lateFee}
          </div>

          {message && (
            <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
              {message}
            </div>
          )}
          <div className="submit-container">
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Saving..." : "Proceed to Pay"}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .page-container {
          max-width: 900px;
          margin: 2rem auto;
          padding: 0 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #2c3e50;
          animation: fadeIn 0.8s ease-out;
        }
        
        h1 {
          text-align: center;
          margin-bottom: 2rem;
          color: #2c3e50;
          font-size: 2.5rem;
          position: relative;
          padding-bottom: 0.5rem;
          animation: slideDown 0.6s ease-out;
        }
        
        h1::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #3498db, #2c3e50);
          border-radius: 2px;
        }
        
        .contact-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          padding: 2.5rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .contact-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 5px;
          height: 100%;
          background: linear-gradient(to bottom, #3498db, #2c3e50);
        }
        
        .contact-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        
        .full {
          grid-column: 1 / -1;
        }
        
        .form-group {
          position: relative;
          margin-bottom: 0.5rem;
          animation: fadeInUp 0.6s ease-out;
        }
        
        label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #34495e;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }
        
        input, select, textarea {
          width: 100%;
          padding: 0.85rem 1rem;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background-color: #f9f9f9;
        }
        
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
          background-color: #fff;
          transform: translateY(-2px);
        }
        
        input:hover, select:hover, textarea:hover {
          border-color: #3498db;
        }
        
        input[type="file"] {
          padding: 0.5rem;
          background: #f8f9fa;
          border: 1px dashed #ccc;
        }
        
        input[type="file"]:hover {
          border-color: #3498db;
          background: #edf7ff;
        }
        
        .submit-container {
          margin-top: 2rem;
          text-align: center;
          animation: fadeIn 1s ease-out;
        }
        
        .btn {
          padding: 1rem 2.5rem;
          background: linear-gradient(90deg, #3498db, #2c3e50);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: 0.5s;
        }
        
        .btn:hover::before {
          left: 100%;
        }
        
        .btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 7px 15px rgba(0, 0, 0, 0.1);
        }
        
        .btn:active {
          transform: translateY(-1px);
        }
        
        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          h1 {
            font-size: 2rem;
          }
          
          .contact-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}

export default PropertyTaxForm;