import React, { useEffect, useState } from "react";
import api from "../utils/api";

function Section({ title, items, columns, actions }) {
  return (
    <div className="admin-section">
      <h2 className="section-title">{title}</h2>
      <div className="admin-table">
        <div className="admin-row admin-header">
          {columns.map((c) => (
            <div key={c.key} className="admin-cell header-cell">{c.label}</div>
          ))}
          {actions && <div className="admin-cell header-cell">Actions</div>}
        </div>
        {items.length === 0 && (
          <div className="admin-row no-items-row">
            <div className="admin-cell no-items" style={{ gridColumn: `1 / span ${columns.length + (actions ? 1 : 0)}` }}>
              No items found
            </div>
          </div>
        )}
        {items.map((item, index) => (
          <div key={item._id} className="admin-row data-row" style={{ animationDelay: `${index * 0.05}s` }}>
            {columns.map((c) => (
              <div key={c.key} className="admin-cell">{typeof c.render === 'function' ? c.render(item) : item[c.key]}</div>
            ))}
            {actions && (
              <div className="admin-cell admin-actions">
                {actions.map((a) => (
                  <button 
                    key={a.label} 
                    className={`action-btn ${a.kind === 'danger' ? 'btn-danger' : 'btn-primary'}`} 
                    onClick={() => a.onClick(item)}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Admin() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ birth: [], death: [], community: [], firstGrad: [], income: [], nativity: [], grievances: [], taxes: [] });
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/admin/list");
      setData(res.data.data);
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function act(url, payload) {
    await api.post(url, payload || {});
    await load();
  }

  return (
    <div className="page-container">
      <div className="header-content">
        <h1>Admin Dashboard</h1>
        <p className="subtitle">Review and manage certificate requests, grievances, and tax payments</p>
      </div>

      {error && <div className="message error">{error}</div>}
      {loading && <div className="loading-spinner">Loading...</div>}

      {!loading && (
        <div className="admin-content">
          <Section
            title="Birth Certificates"
            items={data.birth}
            columns={[
              { key: 'childName', label: 'Child' },
              { key: 'email', label: 'Email' },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
            ]}
            actions={[
              { label: 'Accept', onClick: (i) => act(`/api/admin/certificates/birth/${i._id}/accept`) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/certificates/birth/${i._id}/decline`) },
            ]}
          />

          <Section
            title="Death Certificates"
            items={data.death}
            columns={[
              { key: 'deceasedName', label: 'Name' },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
            ]}
            actions={[
              { label: 'Accept', onClick: (i) => act(`/api/admin/certificates/death/${i._id}/accept`) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/certificates/death/${i._id}/decline`) },
            ]}
          />

          <Section
            title="Community Certificates"
            items={data.community}
            columns={[
              { key: 'applicantName', label: 'Applicant' },
              { key: 'email', label: 'Email' },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
            ]}
            actions={[
              { label: 'Accept', onClick: (i) => act(`/api/admin/certificates/community/${i._id}/accept`) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/certificates/community/${i._id}/decline`) },
            ]}
          />

          <Section
            title="First Graduate Certificates"
            items={data.firstGrad}
            columns={[
              { key: 'applicantName', label: 'Applicant' },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
            ]}
            actions={[
              { label: 'Accept', onClick: (i) => act(`/api/admin/certificates/first-graduate/${i._id}/accept`) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/certificates/first-graduate/${i._id}/decline`) },
            ]}
          />

          <Section
            title="Income Certificates"
            items={data.income}
            columns={[
              { key: 'applicantName', label: 'Applicant' },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
            ]}
            actions={[
              { label: 'Accept', onClick: (i) => act(`/api/admin/certificates/income/${i._id}/accept`) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/certificates/income/${i._id}/decline`) },
            ]}
          />

          <Section
            title="Nativity Certificates"
            items={data.nativity}
            columns={[
              { key: 'applicantName', label: 'Applicant' },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
            ]}
            actions={[
              { label: 'Accept', onClick: (i) => act(`/api/admin/certificates/nativity/${i._id}/accept`) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/certificates/nativity/${i._id}/decline`) },
            ]}
          />

          <Section
            title="Grievances"
            items={data.grievances}
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'subject', label: 'Subject' },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
              { key: 'createdAt', label: 'Submitted', render: (i) => new Date(i.createdAt).toLocaleString() },
            ]}
            actions={[
              { label: 'Resolve', onClick: (i) => act(`/api/admin/grievances/${i._id}/status`, { status: "Resolved" }) },
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/grievances/${i._id}/status`, { status: "Declined" }) },
            ]}
          />

          <Section
            title="Tax Payments"
            items={data.taxes}
            columns={[
              { key: 'type', label: 'Type' },
              { key: 'amount', label: 'Amount', render: (i) => `₹${(i.amount + (i.lateFee || 0)).toFixed(2)}` },
              { key: 'status', label: 'Status', render: (i) => <span className={`status-badge status-${i.status.toLowerCase()}`}>{i.status}</span> },
              { key: 'createdAt', label: 'Created', render: (i) => new Date(i.createdAt).toLocaleString() },
            ]}
            actions={[
              { label: 'Decline', kind: 'danger', onClick: (i) => act(`/api/admin/taxes/${i._id}/status`, { status: "declined" }) },
              { label: 'Refund', kind: 'danger', onClick: (i) => act(`/api/admin/taxes/${i._id}/status`, { status: "refunded" }) },
            ]}
          />
        </div>
      )}

      <style jsx>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .page-container {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 3rem 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #2c3e50;
          animation: fadeIn 0.8s ease-out;
          min-height: 100vh;
        }
        
        .header-content {
          text-align: center;
          margin-bottom: 3rem;
          animation: slideDown 0.6s ease-out;
          padding: 0 1rem;
        }
        
        h1 {
          font-size: 3.2rem;
          margin-bottom: 1.5rem;
          color: #2c3e50;
          position: relative;
          display: inline-block;
          font-weight: 700;
        }
        
        h1::after {
          content: '';
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 5px;
          background: linear-gradient(90deg, #3498db, #2c3e50);
          border-radius: 3px;
        }
        
        .subtitle {
          font-size: 1.3rem;
          color: #7f8c8d;
          margin-top: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }
        
        .admin-content {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }
        
        .admin-section {
          background: white;
          border-radius: 16px;
          padding: 2.5rem;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(52, 152, 219, 0.1);
          animation: fadeInUp 0.6s ease-out;
        }
        
        .section-title {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          color: #2c3e50;
          position: relative;
          padding-bottom: 0.5rem;
          font-weight: 600;
        }
        
        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: #3498db;
          border-radius: 2px;
        }
        
        .admin-table {
          width: 100%;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid #eee;
        }
        
        .admin-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          border-bottom: 1px solid #eee;
          transition: all 0.3s ease;
        }
        
        .admin-row:last-child {
          border-bottom: none;
        }
        
        .admin-header {
          background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
          font-weight: 600;
        }
        
        .admin-cell {
          padding: 1rem 1.2rem;
          display: flex;
          align-items: center;
          word-break: break-word;
        }
        
        .header-cell {
          font-weight: 600;
          color: #2c3e50;
          background: linear-gradient(135deg, #f8f9ff 0%, #edf2ff 100%);
        }
        
        .data-row {
          animation: fadeInUp 0.5s ease-out;
          animation-fill-mode: both;
        }
        
        .data-row:hover {
          background-color: #f9f9ff;
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }
        
        .no-items-row {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }
        
        .no-items {
          text-align: center;
          color: #7f8c8d;
          font-style: italic;
        }
        
        .admin-actions {
          display: flex;
          gap: 0.8rem;
          flex-wrap: wrap;
        }
        
        .action-btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        
        .btn-primary {
          background: linear-gradient(90deg, #3498db, #2c3e50);
          color: white;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
        }
        
        .btn-danger {
          background: linear-gradient(90deg, #e74c3c, #c0392b);
          color: white;
        }
        
        .btn-danger:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(231, 76, 60, 0.3);
        }
        
        .status-badge {
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
        }
        
        .status-pending {
          background-color: #fff3cd;
          color: #856404;
        }
        
        .status-approved, .status-accepted, .status-resolved {
          background-color: #d4edda;
          color: #155724;
        }
        
        .status-declined, .status-refunded {
          background-color: #f8d7da;
          color: #721c24;
        }
        
        .message {
          padding: 1.2rem;
          margin: 1rem 0;
          border-radius: 12px;
          text-align: center;
          font-weight: 500;
          font-size: 1.1rem;
          animation: fadeIn 0.5s ease-out;
        }
        
        .message.error {
          background-color: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }
        
        .loading-spinner {
          text-align: center;
          padding: 3rem;
          font-size: 1.2rem;
          color: #7f8c8d;
          animation: pulse 1.5s infinite;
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
            transform: translateY(-40px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        
        /* Responsive adjustments */
        @media (max-width: 1200px) {
          .admin-row {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        @media (max-width: 900px) {
          .admin-row {
            grid-template-columns: repeat(3, 1fr);
          }
          
          .admin-actions {
            flex-direction: column;
          }
        }
        
        @media (max-width: 768px) {
          .page-container {
            padding: 2rem 1rem;
          }
          
          h1 {
            font-size: 2.5rem;
          }
          
          .subtitle {
            font-size: 1.1rem;
          }
          
          .admin-section {
            padding: 1.5rem;
          }
          
          .admin-row {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .admin-cell {
            padding: 0.8rem;
          }
        }
        
        @media (max-width: 500px) {
          .admin-row {
            grid-template-columns: 1fr;
          }
          
          .admin-section {
            padding: 1rem;
          }
          
          .section-title {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Admin;