import React, { useState } from "react";
import api from "../../utils/api";

function FirstGraduateCertificateForm() {
  // State to store selected file names
  const [files, setFiles] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const { id, files: selectedFiles } = e.target;
    if (selectedFiles.length > 0) {
      setFiles((prev) => ({ ...prev, [id]: selectedFiles[0].name }));
    }
  };

  return (
    <div className="page-container">
      <h1>First Graduate Certificate Application</h1>
      <div className="contact-card">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSubmitting(true);
            setMessage("");
            try {
              const data = new FormData(e.target);
              const res = await api.post(
                "/api/first-graduate-certificate",
                data,
                { headers: { "Content-Type": "multipart/form-data" } }
              );
              setMessage("Application submitted successfully!");
              console.log("Application ID:", res.data.id);
              e.target.reset();
              setFiles({});
            } catch (err) {
              console.error(err);
              setMessage("Error submitting application. Please try again.");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <div className="form-grid">
            {/* Personal Details */}
            <div className="form-group">
              <label htmlFor="applicantName">Applicant Full Name</label>
              <input id="applicantName" name="applicantName" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input id="dob" name="dob" type="date" required />
            </div>
            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select id="gender" name="gender" required>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="fatherName">Father's Name</label>
              <input id="fatherName" name="fatherName" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="motherName">Mother's Name</label>
              <input id="motherName" name="motherName" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="fatherOccupation">Father's Occupation</label>
              <input id="fatherOccupation" name="fatherOccupation" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="motherOccupation">Mother's Occupation</label>
              <input id="motherOccupation" name="motherOccupation" type="text" required />
            </div>
            <div className="form-group full">
              <label htmlFor="address">Address</label>
              <input id="address" name="address" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="aadhaar">Aadhaar Number</label>
              <input id="aadhaar" name="aadhaar" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile</label>
              <input id="mobile" name="mobile" type="tel" required />
            </div>
            <div className="form-group">
              <label htmlFor="community">Community / Caste</label>
              <input id="community" name="community" type="text" required />
            </div>
            <div className="form-group">
              <label htmlFor="education">Latest Education Qualification</label>
              <input id="education" name="education" type="text" required />
            </div>
            <div className="form-group full">
              <label htmlFor="familyGraduates">Any Graduates in Family?</label>
              <select id="familyGraduates" name="familyGraduates" required>
                <option value="">Select</option>
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>

            {/* File Upload Section */}
            <div className="form-group full">
              <h3 className="section-subtitle">Upload Required Documents</h3>
            </div>
            {[
              { id: "aadhaarFile", label: "Aadhaar Card" },
              { id: "communityFile", label: "Community Certificate" },
              { id: "educationFile", label: "Educational Proof (SSLC/HSC/TC)" },
              { id: "affidavitFile", label: "Affidavit (Self-declaration)" },
            ].map((doc) => (
              <div className="form-group" key={doc.id}>
                <label htmlFor={doc.id}>{doc.label}</label>
                <input
                  id={doc.id}
                  name={doc.id}
                  type="file"
                  accept="image/*,application/pdf"
                  required
                  onChange={handleFileChange}
                />
                {files[doc.id] && (
                  <p className="file-selected">
                    Selected: {files[doc.id]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="submit-container">
            {message && (
              <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
                {message}
              </div>
            )}
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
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
          max-width: 1000px;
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
          width: 120px;
          height: 4px;
          background: linear-gradient(90deg, #3498db, #2c3e50);
          border-radius: 2px;
        }
        
        .section-subtitle {
          color: #2c3e50;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #eaeaea;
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
        
        .file-selected {
          font-size: 0.9rem;
          color: #27ae60;
          margin-top: 0.3rem;
          animation: fadeIn 0.3s ease-out;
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

export default FirstGraduateCertificateForm;