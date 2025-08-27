import React, { useState } from "react";
import api from "../../utils/api";

function CommunityCertificateForm() {
  const [formData, setFormData] = useState({
    applicantName: "",
    fatherName: "",
    dob: "",
    gender: "",
    religion: "",
    community: "",
    caste: "",
    address: "",
    presentAddress: "",
    aadhaar: "",
    mobile: "",
    email: "",
    district: "",
    taluk: "",
    village: ""
  });

  const [files, setFiles] = useState({
    aadhaarFile: null,
    addressProof: null,
    parentCommunityCert: null,
    birthOrSchoolCert: null
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    // Validate Aadhaar
    if (!formData.aadhaar) {
      newErrors.aadhaar = "Aadhaar number is required";
    } else if (!/^\d{12}$/.test(formData.aadhaar)) {
      newErrors.aadhaar = "Aadhaar must be exactly 12 digits";
    }
    
    // Validate mobile
    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9+\-\s()]{10,}$/.test(formData.mobile)) {
      newErrors.mobile = "Please enter a valid mobile number";
    }
    
    // Validate email if provided
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    // Validate required files
    if (!files.aadhaarFile) newErrors.aadhaarFile = "Aadhaar card is required";
    if (!files.addressProof) newErrors.addressProof = "Address proof is required";
    if (!files.parentCommunityCert) newErrors.parentCommunityCert = "Parent's community certificate is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    setFiles(prev => ({ ...prev, [name]: fileList[0] }));
    
    // Clear error when user selects a file
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Format Aadhaar input as user types (visual formatting only)
  const handleAadhaarChange = (e) => {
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
    setFormData(prev => ({ ...prev, aadhaar: value }));
    
    // Clear error when user types
    if (errors.aadhaar) {
      setErrors(prev => ({ ...prev, aadhaar: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    
    if (!validateForm()) {
      setMessage("Please correct the errors in the form");
      setSubmitting(false);
      return;
    }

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

      const response = await api.post(
        "/api/community-certificate",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setMessage("Application submitted successfully!");
      console.log("Application ID:", response.data.applicationId || response.data.id);
      
      // Reset form
      setFormData({
        applicantName: "",
        fatherName: "",
        dob: "",
        gender: "",
        religion: "",
        community: "",
        caste: "",
        address: "",
        presentAddress: "",
        aadhaar: "",
        mobile: "",
        email: "",
        district: "",
        taluk: "",
        village: ""
      });
      
      setFiles({
        aadhaarFile: null,
        addressProof: null,
        parentCommunityCert: null,
        birthOrSchoolCert: null
      });
      
      // Reset file inputs
      const fileInputs = document.querySelectorAll('input[type="file"]');
      fileInputs.forEach(input => input.value = "");
      
    } catch (error) {
      console.error("Submission error:", error);
      
      if (error.code === 'ECONNABORTED') {
        setMessage("Request timeout. Please check your connection and try again.");
      } else if (error.response) {
        // Server responded with error status
        setMessage(`Error: ${error.response.data.error || error.response.statusText}`);
      } else if (error.request) {
        // Request was made but no response received
        setMessage("Network error. Please check your connection and try again.");
      } else {
        // Other errors
        setMessage("Error submitting application. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Community Certificate Application</h1>
      <div className="contact-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Applicant Details */}
            <div className="form-group">
              <label htmlFor="applicantName">Applicant Full Name</label>
              <input 
                id="applicantName" 
                name="applicantName" 
                type="text" 
                value={formData.applicantName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="fatherName">Father / Guardian Name</label>
              <input 
                id="fatherName" 
                name="fatherName" 
                type="text" 
                value={formData.fatherName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input 
                id="dob" 
                name="dob" 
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
                name="gender" 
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
              <label htmlFor="religion">Religion</label>
              <input 
                id="religion" 
                name="religion" 
                type="text" 
                value={formData.religion}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="community">Community</label>
              <select 
                id="community" 
                name="community" 
                value={formData.community}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="MBC/DNC">MBC/DNC</option>
                <option value="BC">BC</option>
                <option value="OBC">OBC</option>
                <option value="OC">OC</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="caste">Caste / Sub-Caste</label>
              <input 
                id="caste" 
                name="caste" 
                type="text" 
                value={formData.caste}
                onChange={handleChange}
                required 
              />
            </div>

            {/* Address */}
            <div className="form-group full">
              <label htmlFor="address">Permanent Address</label>
              <textarea 
                id="address" 
                name="address" 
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
                name="presentAddress" 
                rows="2"
                value={formData.presentAddress}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Contact */}
            <div className="form-group">
              <label htmlFor="aadhaar">Aadhaar Number</label>
              <input 
                id="aadhaar" 
                name="aadhaar" 
                type="text" 
                placeholder="1234 5678 9012"
                onChange={handleAadhaarChange}
                maxLength="14"
                required 
              />
              {errors.aadhaar && <span className="error-text">{errors.aadhaar}</span>}
              <div className="hint">12 digits without spaces (visual formatting only)</div>
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number</label>
              <input 
                id="mobile" 
                name="mobile" 
                type="tel" 
                value={formData.mobile}
                onChange={handleChange}
                required 
              />
              {errors.mobile && <span className="error-text">{errors.mobile}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Email (optional)</label>
              <input 
                id="email" 
                name="email" 
                type="email" 
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            {/* Nativity */}
            <div className="form-group">
              <label htmlFor="district">District</label>
              <input 
                id="district" 
                name="district" 
                type="text" 
                value={formData.district}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="taluk">Taluk</label>
              <input 
                id="taluk" 
                name="taluk" 
                type="text" 
                value={formData.taluk}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="village">Village</label>
              <input 
                id="village" 
                name="village" 
                type="text" 
                value={formData.village}
                onChange={handleChange}
                required 
              />
            </div>

            {/* Documents Upload */}
            <div className="form-group full">
              <label>Upload Aadhaar Card</label>
              <input 
                name="aadhaarFile" 
                type="file" 
                accept=".jpg,.jpeg,.png,.pdf" 
                onChange={handleFileChange}
                required 
              />
              {errors.aadhaarFile && <span className="error-text">{errors.aadhaarFile}</span>}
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
              {errors.addressProof && <span className="error-text">{errors.addressProof}</span>}
            </div>
            <div className="form-group full">
              <label>Upload Parent's Community Certificate</label>
              <input 
                name="parentCommunityCert" 
                type="file" 
                accept=".jpg,.jpeg,.png,.pdf" 
                onChange={handleFileChange}
                required 
              />
              {errors.parentCommunityCert && <span className="error-text">{errors.parentCommunityCert}</span>}
            </div>
            <div className="form-group full">
              <label>Upload Birth/School Certificate (if available)</label>
              <input 
                name="birthOrSchoolCert" 
                type="file" 
                accept=".jpg,.jpeg,.png,.pdf" 
                onChange={handleFileChange}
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

export default CommunityCertificateForm;