import React from "react";
import { Link } from "react-router-dom";

function Card({ icon, title, description, to }) {
  return (
    <Link to={to} className="card-link">
      <div className="card">
        <div className="card-content">
          <div className="card-icon-container">
            <img src={icon} alt={title} className="card-icon" />
          </div>
          <div className="card-text">
            <h3 className="card-title">{title}</h3>
            <p className="card-description">{description}</p>
          </div>
          <div className="card-arrow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <div className="card-hover-effect"></div>
      </div>
    </Link>
  );
}

function Certificates() {
  return (
    <div className="page-container">
      <div className="header-content">
        <h1>Certificate Services</h1>
        <p className="subtitle">Select a certificate type to begin your application process</p>
      </div>
      <div className="services-grid">
        <Card
          icon="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          title="Birth Certificate"
          description="Official document recording a person's birth information including date, time, and location."
          to="/certificates/birth"
        />
        <Card
          icon="https://cdn-icons-png.flaticon.com/512/3135/3135716.png"
          title="Death Certificate"
          description="Legal document stating the date, location, and cause of a person's death."
          to="/certificates/death"
        />
        <Card
          icon="https://cdn-icons-png.flaticon.com/512/3135/3135717.png"
          title="Community Certificate"
          description="Document certifying a person's social and community background for reservation benefits."
          to="/certificates/community"
        />
        <Card
          icon="https://cdn-icons-png.flaticon.com/512/3135/3135718.png"
          title="Income Certificate"
          description="Proof of annual family income for availing government schemes and benefits."
          to="/certificates/income"
        />
        <Card
          icon="https://cdn-icons-png.flaticon.com/512/3135/3135719.png"
          title="Nativity Certificate"
          description="Document proving a person's native place or place of origin."
          to="/certificates/nativity"
        />
        <Card
          icon="https://cdn-icons-png.flaticon.com/512/3135/3135720.png"
          title="First Graduate Certificate"
          description="Certificate for first-generation graduates in a family for educational benefits."
          to="/certificates/first-graduate"
        />
      </div>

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
          margin-bottom: 4rem;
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
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
          gap: 2.5rem;
          width: 100%;
        }
        
        .card-link {
          text-decoration: none;
          color: inherit;
          display: block;
          height: 100%;
          width: 100%;
        }
        
        .card {
          background: white;
          border-radius: 16px;
          padding: 2.5rem;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          height: 100%;
          display: flex;
          border: 1px solid rgba(52, 152, 219, 0.1);
          width: 100%;
        }
        
        .card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.15);
          border-color: rgba(52, 152, 219, 0.3);
        }
        
        .card-content {
          display: flex;
          align-items: center;
          width: 100%;
          position: relative;
          z-index: 2;
        }
        
        .card-icon-container {
          min-width: 90px;
          height: 90px;
          border-radius: 18px;
          background: linear-gradient(135deg, #3498db, #2c3e50);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 2rem;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px rgba(52, 152, 219, 0.25);
          flex-shrink: 0;
        }
        
        .card:hover .card-icon-container {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 12px 25px rgba(52, 152, 219, 0.4);
        }
        
        .card-icon {
          width: 45px;
          height: 45px;
          filter: invert(1);
        }
        
        .card-text {
          flex: 1;
          text-align: left;
          min-width: 0; /* Prevents flex item from overflowing */
        }
        
        .card-title {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: #2c3e50;
          position: relative;
          font-weight: 600;
        }
        
        .card-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 50px;
          height: 3px;
          background: #3498db;
          transition: width 0.4s ease;
        }
        
        .card:hover .card-title::after {
          width: 100px;
        }
        
        .card-description {
          color: #7f8c8d;
          line-height: 1.7;
          font-size: 1.1rem;
          margin-bottom: 0;
        }
        
        .card-arrow {
          margin-left: 1.5rem;
          color: #3498db;
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.4s ease;
          flex-shrink: 0;
        }
        
        .card:hover .card-arrow {
          opacity: 1;
          transform: translateX(0);
        }
        
        .card-hover-effect {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(52, 152, 219, 0.05), transparent);
          transition: 0.7s;
        }
        
        .card:hover .card-hover-effect {
          left: 100%;
        }
        
        /* Staggered animation for cards */
        .services-grid .card:nth-child(1) { animation-delay: 0.1s; }
        .services-grid .card:nth-child(2) { animation-delay: 0.2s; }
        .services-grid .card:nth-child(3) { animation-delay: 0.3s; }
        .services-grid .card:nth-child(4) { animation-delay: 0.4s; }
        .services-grid .card:nth-child(5) { animation-delay: 0.5s; }
        .services-grid .card:nth-child(6) { animation-delay: 0.6s; }
        
        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(40px);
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
        
        /* Responsive adjustments */
        @media (max-width: 1100px) {
          .services-grid {
            grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
          }
        }
        
        @media (max-width: 1000px) {
          .services-grid {
            grid-template-columns: 1fr;
            max-width: 700px;
            margin: 0 auto;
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
          
          .card {
            padding: 2rem;
          }
          
          .card-content {
            flex-direction: column;
            text-align: center;
          }
          
          .card-icon-container {
            margin-right: 0;
            margin-bottom: 1.5rem;
          }
          
          .card-text {
            text-align: center;
          }
          
          .card-title::after {
            left: 50%;
            transform: translateX(-50%);
          }
          
          .card-arrow {
            display: none;
          }
        }
        
        @media (max-width: 500px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
          
          .card {
            padding: 1.5rem;
          }
          
          .card-icon-container {
            width: 70px;
            height: 70px;
          }
          
          .card-icon {
            width: 35px;
            height: 35px;
          }
          
          .card-title {
            font-size: 1.5rem;
          }
          
          .card-description {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Certificates;