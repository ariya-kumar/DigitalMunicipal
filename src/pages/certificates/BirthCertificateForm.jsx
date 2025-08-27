// Frontend: BirthCertificateForm.js
import React, { useState } from "react";
import api from "../../utils/api";

function BirthCertificateForm() {
  const [formData, setFormData] = useState({
    childName: "",
    dob: "",
    gender: "",
    placeOfBirth: "",
    fatherName: "",
    fatherAadhaar: "",
    motherName: "",
    motherAadhaar: "",
    address: "",
    presentAddress: "",
    contact: "",
    email: "",
    informantName: "",
    relation: "",
  });

  const [files, setFiles] = useState({
    birthProof: null,
    addressProof: null,
    idProof: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validateAadhaar = (aadhaar) => {
    if (!aadhaar) return true; // Empty is allowed (optional field)
    return /^\d{12}$/.test(aadhaar);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    
    // Clear error when user types
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    setFiles((prev) => ({ ...prev, [name]: fileList[0] }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Validate Aadhaar numbers
    if (formData.fatherAadhaar && !validateAadhaar(formData.fatherAadhaar)) {
      newErrors.fatherAadhaar = "Aadhaar must be exactly 12 digits";
    }
    
    if (formData.motherAadhaar && !validateAadhaar(formData.motherAadhaar)) {
      newErrors.motherAadhaar = "Aadhaar must be exactly 12 digits";
    }
    
    // Validate contact number
    if (!formData.contact) {
      newErrors.contact = "Contact number is required";
    } else if (!/^[0-9+\-\s()]{10,}$/.test(formData.contact)) {
      newErrors.contact = "Please enter a valid contact number";
    }
    
    // Validate email if provided
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setMessage("Please correct the errors in the form");
      return;
    }
    
    setSubmitting(true);
    setMessage("");

    try {
      const data = new FormData();
      
      // Append form data
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });
      
      // Append files
      Object.keys(files).forEach(key => {
        if (files[key]) {
          data.append(key, files[key]);
        }
      });

      const response = await api.post("/api/birth-certificate", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Application submitted successfully!");
      console.log("Application ID:", response.data.applicationId || response.data.id);
      
      // Reset form
      setFormData({
        childName: "",
        dob: "",
        gender: "",
        placeOfBirth: "",
        fatherName: "",
        fatherAadhaar: "",
        motherName: "",
        motherAadhaar: "",
        address: "",
        presentAddress: "",
        contact: "",
        email: "",
        informantName: "",
        relation: "",
      });
      
      setFiles({
        birthProof: null,
        addressProof: null,
        idProof: null,
      });
      
      setErrors({});
    } catch (error) {
      console.error("Error submitting form:", error);
      if (error.response && error.response.data && error.response.data.error) {
        setMessage(`Error: ${error.response.data.error}`);
      } else {
        setMessage("Error submitting application. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Format Aadhaar input as user types (visual formatting only)
  const handleAadhaarChange = (e, field) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length > 12) {
      value = value.slice(0, 12); // Limit to 12 digits
    }
    
    // Visual formatting (doesn't affect the actual value)
    let displayValue = value;
    if (value.length > 8) {
      displayValue = `${value.slice(0, 4)} ${value.slice(4, 8)} ${value.slice(8)}`;
    } else if (value.length > 4) {
      displayValue = `${value.slice(0, 4)} ${value.slice(4)}`;
    }
    
    // Update the input display but store only digits
    e.target.value = displayValue;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="page-container">
      <h1>Birth Certificate Application</h1>
      <div className="contact-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Child Details */}
            <div className="form-group">
              <label htmlFor="childName">Child's Full Name</label>
              <input 
                id="childName" 
                type="text" 
                value={formData.childName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input 
                id="dob" 
                type="date" 
                value={formData.dob}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select 
                id="gender" 
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="placeOfBirth">Place of Birth</label>
              <input 
                id="placeOfBirth" 
                type="text" 
                value={formData.placeOfBirth}
                onChange={handleChange}
                required 
              />
            </div>

            {/* Parent Details */}
            <div className="form-group">
              <label htmlFor="fatherName">Father's Name</label>
              <input 
                id="fatherName" 
                type="text" 
                value={formData.fatherName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="fatherAadhaar">Father's Aadhaar (Optional)</label>
              <input 
                id="fatherAadhaar" 
                type="text" 
                placeholder="1234 5678 9012"
                onChange={(e) => handleAadhaarChange(e, 'fatherAadhaar')}
                maxLength="14" // 12 digits + 2 spaces
              />
              {errors.fatherAadhaar && <span className="error-text">{errors.fatherAadhaar}</span>}
              <div className="hint">12 digits without spaces (visual formatting only)</div>
            </div>
            <div className="form-group">
              <label htmlFor="motherName">Mother's Name</label>
              <input 
                id="motherName" 
                type="text" 
                value={formData.motherName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="motherAadhaar">Mother's Aadhaar (Optional)</label>
              <input 
                id="motherAadhaar" 
                type="text" 
                placeholder="1234 5678 9012"
                onChange={(e) => handleAadhaarChange(e, 'motherAadhaar')}
                maxLength="14" // 12 digits + 2 spaces
              />
              {errors.motherAadhaar && <span className="error-text">{errors.motherAadhaar}</span>}
              <div className="hint">12 digits without spaces (visual formatting only)</div>
            </div>

            {/* Address */}
            <div className="form-group full">
              <label htmlFor="address">Permanent Address</label>
              <textarea 
                id="address" 
                rows="2" 
                value={formData.address}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <div className="form-group full">
              <label htmlFor="presentAddress">Present Address</label>
              <textarea 
                id="presentAddress" 
                rows="2"
                value={formData.presentAddress}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="contact">Contact Number</label>
              <input 
                id="contact" 
                type="tel" 
                value={formData.contact}
                onChange={handleChange}
                required 
              />
              {errors.contact && <span className="error-text">{errors.contact}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Email (optional)</label>
              <input 
                id="email" 
                type="email" 
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            {/* Informant */}
            <div className="form-group">
              <label htmlFor="informantName">Informant's Name</label>
              <input 
                id="informantName" 
                type="text" 
                value={formData.informantName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="relation">Relation to Child</label>
              <input 
                id="relation" 
                type="text" 
                value={formData.relation}
                onChange={handleChange}
                required 
              />
            </div>

            {/* Documents Upload */}
            <div className="form-group full">
              <label>Upload Proof of Birth (Hospital/Doctor Certificate)</label>
              <input 
                name="birthProof"
                type="file" 
                accept=".jpg,.jpeg,.png,.pdf" 
                onChange={handleFileChange}
                required 
              />
            </div>
            <div className="form-group full">
              <label>Upload Address Proof</label>
              <input 
                name="addressProof"
                type="file" 
                accept=".jpg,.jpeg,.png,.pdf" 
                onChange={handleFileChange}
                required 
              />
            </div>
            <div className="form-group full">
              <label>Upload Parents' Aadhaar / ID Proof</label>
              <input 
                name="idProof"
                type="file" 
                accept=".jpg,.jpeg,.png,.pdf" 
                onChange={handleFileChange}
                multiple 
              />
            </div>
          </div>

          {/* Status Message */}
          {message && (
            <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
              {message}
            </div>
          )}

          {/* Submit */}
          <div className="submit-container">
            <button 
              className="btn btn-primary" 
              type="submit"
              disabled={submitting}
            >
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
        
        .error-text {
          color: #e74c3c;
          font-size: 0.85rem;
          display: block;
          margin-top: 0.25rem;
        }
        
        .hint {
          color: #7f8c8d;
          font-size: 0.8rem;
          margin-top: 0.25rem;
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

export default BirthCertificateForm;