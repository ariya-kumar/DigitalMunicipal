import React, { useState } from "react";
import api from "../utils/api";

function Grievances() {
  const [complaintId, setComplaintId] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [message, setMessage] = useState("");
  const [grievanceData, setGrievanceData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleGrievanceChange = (e) => {
    const { id, value } = e.target;
    setGrievanceData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmitGrievance = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      // Validate form
      if (!grievanceData.name || !grievanceData.email || !grievanceData.subject || !grievanceData.message) {
        setMessage("Please fill in all required fields");
        setSubmitting(false);
        return;
      }

      // Email validation
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(grievanceData.email)) {
        setMessage("Please enter a valid email address");
        setSubmitting(false);
        return;
      }

      // Simulate API call (replace with actual API endpoint)
      const response = await api.post("/api/grievances", grievanceData, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000
      });

      setMessage("Grievance submitted successfully! Your complaint ID: " + response.data.complaintId);
      
      // Reset form
      setGrievanceData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      
    } catch (error) {
      console.error("Error submitting grievance:", error);
      
      if (error.code === 'ECONNABORTED') {
        setMessage("Request timeout. Please check your connection and try again.");
      } else if (error.response) {
        setMessage(`Error: ${error.response.data.error || "Server error"}`);
      } else if (error.request) {
        setMessage("Network error. Please check your connection and try again.");
      } else {
        setMessage("Error submitting grievance. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    setTracking(true);
    setStatus("");
    setMessage("");

    if (!complaintId.trim()) {
      setMessage("Please enter a complaint ID");
      setTracking(false);
      return;
    }

    try {
      // Simulate API call (replace with actual API endpoint)
      const response = await api.get(`/api/grievances/${complaintId}`, {
        timeout: 10000
      });

      // Assuming the API returns status in the response
      const complaintStatus = response.data.status || "Pending";
      
      // Set appropriate status emoji based on the status
      if (complaintStatus.toLowerCase().includes("resolved")) {
        setStatus("✅ Resolved");
      } else if (complaintStatus.toLowerCase().includes("progress")) {
        setStatus("⏳ In Progress");
      } else {
        setStatus("🟡 Pending");
      }
      
    } catch (error) {
      console.error("Error tracking complaint:", error);
      
      if (error.response && error.response.status === 404) {
        setMessage("Complaint ID not found. Please check the ID and try again.");
      } else if (error.code === 'ECONNABORTED') {
        setMessage("Request timeout. Please check your connection and try again.");
      } else if (error.request) {
        setMessage("Network error. Please check your connection and try again.");
      } else {
        setMessage("Error tracking complaint. Please try again.");
      }
    } finally {
      setTracking(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Grievances / Complaints</h1>
      <p className="intro-text">
        If you are facing issues regarding Gas, Water, Electricity, or Cleanliness,
        please submit your grievance below. You can also track your complaint status.
      </p>

      {/* Complaint Form */}
      <div className="contact-card">
        <h2 className="section-title">Submit a Grievance</h2>
        <form onSubmit={handleSubmitGrievance}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input 
                id="name" 
                type="text" 
                placeholder="Jane Doe" 
                value={grievanceData.name}
                onChange={handleGrievanceChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input 
                id="email" 
                type="email" 
                placeholder="jane@example.com" 
                value={grievanceData.email}
                onChange={handleGrievanceChange}
                required 
              />
            </div>

            <div className="form-group full">
              <label htmlFor="subject">Type of Complaint *</label>
              <select 
                id="subject" 
                value={grievanceData.subject}
                onChange={handleGrievanceChange}
                required
              >
                <option value="">-- Select Complaint Type --</option>
                <option value="gas">Gas</option>
                <option value="water">Water</option>
                <option value="electricity">Electricity</option>
                <option value="cleanliness">Cleanliness of Environment</option>
              </select>
            </div>

            <div className="form-group full">
              <label htmlFor="message">Complaint Details *</label>
              <textarea
                id="message"
                placeholder="Write your grievance here..."
                rows="4"
                value={grievanceData.message}
                onChange={handleGrievanceChange}
                required
              />
            </div>
          </div>

          {message && !message.includes("complaint ID") && (
            <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
              {message}
            </div>
          )}

          <div className="submit-container">
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Grievance"}
            </button>
          </div>
        </form>
      </div>

      {/* Complaint Tracker */}
      <div className="contact-card tracker-card" style={{ marginTop: "2rem" }}>
        <h2 className="section-title">Track Your Complaint</h2>
        <form onSubmit={handleTrack}>
          <div className="form-grid">
            <div className="form-group full">
              <label htmlFor="complaintId">Complaint ID *</label>
              <input
                id="complaintId"
                type="text"
                placeholder="Enter your complaint ID"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                required
              />
            </div>
          </div>

          {message && message.includes("complaint ID") && (
            <div className={`message ${message.includes("not found") ? "error" : "success"}`}>
              {message}
            </div>
          )}

          <div className="submit-container">
            <button className="btn btn-primary" type="submit" disabled={tracking}>
              {tracking ? "Tracking..." : "Track Status"}
            </button>
          </div>
        </form>

        {status && (
          <div className="status-display">
            Complaint Status: <span className={`status-text ${status.includes('✅') ? 'resolved' : status.includes('⏳') ? 'progress' : 'pending'}`}>{status}</span>
          </div>
        )}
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
          margin-bottom: 1rem;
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
        
        .intro-text {
          text-align: center;
          margin-bottom: 2rem;
          font-size: 1.1rem;
          line-height: 1.6;
          color: #5a6c7d;
          animation: fadeIn 1s ease-out;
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
        
        .tracker-card {
          background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
          border-left: 5px solid #ff9800;
        }
        
        .tracker-card::before {
          display: none;
        }
        
        .section-title {
          margin-bottom: 1.5rem;
          color: #2c3e50;
          font-size: 1.8rem;
          position: relative;
          padding-bottom: 0.5rem;
        }
        
        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #3498db, #2c3e50);
          border-radius: 2px;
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
        
        textarea {
          resize: vertical;
          min-height: 100px;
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
        
        .btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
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
        
        .btn:hover:not(:disabled)::before {
          left: 100%;
        }
        
        .btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 7px 15px rgba(0, 0, 0, 0.1);
        }
        
        .btn:active:not(:disabled) {
          transform: translateY(-1px);
        }
        
        .message {
          padding: 1rem;
          margin: 1rem 0;
          border-radius: 8px;
          text-align: center;
          font-weight: 500;
        }
        
        .message.success {
          background-color: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }
        
        .message.error {
          background-color: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }
        
        .status-display {
          margin-top: 1.5rem;
          padding: 1.5rem;
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
          border-radius: 8px;
          text-align: center;
          font-size: 1.1rem;
          border-left: 4px solid #3498db;
          animation: fadeIn 0.5s ease-out;
        }
        
        .status-text {
          font-weight: bold;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
        }
        
        .status-text.resolved {
          color: #27ae60;
          background: rgba(39, 174, 96, 0.1);
        }
        
        .status-text.progress {
          color: #f39c12;
          background: rgba(243, 156, 18, 0.1);
        }
        
        .status-text.pending {
          color: #e74c3c;
          background: rgba(231, 76, 60, 0.1);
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
          
          .section-title {
            font-size: 1.5rem;
          }
          
          .contact-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Grievances;