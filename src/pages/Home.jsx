import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Home() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  
  useEffect(() => {
    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.3,
      rootMargin: "0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    }, observerOptions);
    
    // Observe all elements with the 'observe' class
    document.querySelectorAll('.observe').forEach(el => {
      observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <div className="hero-background">
          <div className="gradient-bg">
            <div className="gradient-1"></div>
            <div className="gradient-2"></div>
            <div className="gradient-3"></div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text observe">
            <h1 className="hero-title">
              Welcome to <span className="highlight">Municipality Services</span>
            </h1>
            <p className="hero-subtitle">
              Streamlined digital services for all your municipal needs. Apply for certificates, 
              pay taxes, and access government services from the comfort of your home.
            </p>
            <div className="hero-cta">
              <Link to="/certificates" className="btn btn-primary">
                <span>Apply for Certificates</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/taxes" className="btn btn-secondary">
                <span>Pay Taxes Online</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12.5 7.5H11V13L16.2 16.2L17 15L12.5 12.3V7.5Z" fill="currentColor"/>
                </svg>
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card card-1">
              <div className="card-icon">📋</div>
              <h4>Certificates</h4>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">💰</div>
              <h4>Tax Payments</h4>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">🏠</div>
              <h4>Property Services</h4>
            </div>
            <div className="main-visual">
              <div className="visual-circle">
                <div className="inner-shape"></div>
                <div className="particles">
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-header observe">
          <h2>Our Services</h2>
          <p>Comprehensive municipal services designed for your convenience</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-item observe">
            <div className="feature-icon">
              <div className="icon-wrapper">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" fill="#1a5276"/>
                </svg>
              </div>
            </div>
            <h3>Quick Processing</h3>
            <p>Fast and efficient processing of all your certificate applications with minimal wait times.</p>
          </div>
          
          <div className="feature-item observe">
            <div className="feature-icon">
              <div className="icon-wrapper">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2zm0 20c-5.41 0-9.8-4.39-9.8-9.8 0-5.41 4.39-9.8 9.8-9.8 5.41 0 9.8 4.39 9.8 9.8 0 5.41-4.39 9.8-9.8 9.8zm4.9-13.5L12 10.5 7.1 8.5l1.2 2.5L5 13.5h4l-1.2 2.5 4.2-2 4.2 2L15 13.5h4l-3.3-2.5 1.2-2.5z" fill="#1a5276"/>
                </svg>
              </div>
            </div>
            <h3>Secure Payments</h3>
            <p>Safe and encrypted payment gateway for all your tax payments and service charges.</p>
          </div>
          
          <div className="feature-item observe">
            <div className="feature-icon">
              <div className="icon-wrapper">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2zm0 20c-5.41 0-9.8-4.39-9.8-9.8 0-5.41 4.39-9.8 9.8-9.8 5.41 0 9.8 4.39 9.8 9.8 0 5.41-4.39 9.8-9.8 9.8zm-1-16h2v8h-2V6z" fill="#1a5276"/>
                </svg>
              </div>
            </div>
            <h3>24/7 Access</h3>
            <p>Access municipal services anytime, anywhere with our online platform.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats" ref={statsRef}>
        <div className="stats-background">
          <div className="stats-gradient"></div>
        </div>
        <div className="stats-container">
          <div className="stat-item observe">
            <div className="stat-icon">📄</div>
            <h3 data-target="10000">0</h3>
            <p>Certificates Issued</p>
          </div>
          <div className="stat-item observe">
            <div className="stat-icon">💳</div>
            <h3 data-target="5000">0</h3>
            <p>Tax Payments Processed</p>
          </div>
          <div className="stat-item observe">
            <div className="stat-icon">😊</div>
            <h3 data-target="99">0</h3>
            <p>Customer Satisfaction</p>
          </div>
          <div className="stat-item observe">
            <div className="stat-icon">⏰</div>
            <h3>24/7</h3>
            <p>Service Availability</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background">
          <div className="cta-gradient"></div>
        </div>
        <div className="cta-content observe">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of satisfied citizens who have used our online services</p>
          <div className="cta-buttons">
            <Link to="/certificates" className="btn btn-large">Apply Now</Link>
            <Link to="/contact" className="btn btn-outline-large">Contact Us</Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .home-container {
          width: 100%;
          overflow-x: hidden;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #2c3e50;
        }
        
        /* Hero Section */
        .hero {
          position: relative;
          padding: 6rem 2rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }
        
        .gradient-bg {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        .gradient-1 {
          position: absolute;
          top: -20%;
          right: -10%;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgb(255, 255, 255) 0%, rgba(52, 152, 219, 0) 70%);
          animation: pulse 15s infinite alternate;
        }
        
        .gradient-2 {
          position: absolute;
          bottom: -10%;
          left: -5%;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgb(255, 255, 255) 0%, rgba(41, 128, 185, 0) 70%);
          animation: pulse 12s infinite alternate-reverse;
        }
        
        .gradient-3 {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 800px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(26, 82, 118, 0.2) 0%, rgba(26, 82, 118, 0) 70%);
          animation: pulse 20s infinite alternate;
        }
        
        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          z-index: 2;
        }
        
        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          color:rgb(255, 255, 255); /* High contrast dark blue */
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .highlight {
          background: linear-gradient(90deg,rgb(255, 255, 255),rgb(167, 188, 202));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
        }
        
        .highlight::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg,rgb(255, 255, 255), #2874a6);
          border-radius: 3px;
        }
        
        .hero-subtitle {
          font-size: 1.3rem;
          color:rgb(255, 255, 255); /* Darker text for better contrast */
          margin-bottom: 2.5rem;
          line-height: 1.6;
          font-weight: 500;
        }
        
        .hero-cta {
          display: flex;
          gap: 1rem;
        }
        
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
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
        
        .btn-primary {
          background: linear-gradient(90deg, #1a5276, #2874a6);
          color: white;
          box-shadow: 0 10px 20px rgba(26, 82, 118, 0.3);
        }
        
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 25px rgba(26, 82, 118, 0.4);
        }
        
        .btn-secondary {
          background: rgba(255, 255, 255, 0.95);
          color: #1a5276;
          border: 2px solid #1a5276;
          backdrop-filter: blur(10px);
        }
        
        .btn-secondary:hover {
          background: #1a5276;
          color: white;
          transform: translateY(-3px);
        }
        
        .hero-visual {
          position: relative;
          height: 400px;
        }
        
        .main-visual {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .visual-circle {
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: rotate 20s linear infinite;
        }
        
        .inner-shape {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 20px;
          transform: rotate(45deg);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .particles {
          position: absolute;
          width: 100%;
          height: 100%;
        }
        
        .particle {
          position: absolute;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 50%;
        }
        
        .particle:nth-child(1) {
          top: 20px;
          left: 40px;
          width: 10px;
          height: 10px;
          animation: particle-float 8s ease-in-out infinite;
        }
        
        .particle:nth-child(2) {
          top: 60px;
          right: 30px;
          width: 8px;
          height: 8px;
          animation: particle-float 10s ease-in-out infinite 1s;
        }
        
        .particle:nth-child(3) {
          bottom: 50px;
          left: 30px;
          width: 12px;
          height: 12px;
          animation: particle-float 9s ease-in-out infinite 2s;
        }
        
        .particle:nth-child(4) {
          bottom: 30px;
          right: 50px;
          width: 6px;
          height: 6px;
          animation: particle-float 7s ease-in-out infinite 3s;
        }
        
        .particle:nth-child(5) {
          top: 100px;
          left: 100px;
          width: 9px;
          height: 9px;
          animation: particle-float 11s ease-in-out infinite 4s;
        }
        
        .floating-card {
          position: absolute;
          background: rgba(255, 255, 255, 0.95);
          padding: 1.5rem;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          z-index: 2;
          animation: float 6s ease-in-out infinite;
          transition: all 0.3s ease;
          color: #1a5276; /* High contrast text color */
        }
        
        .floating-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }
        
        .card-1 {
          top: 0;
          left: 0;
          animation-delay: 0s;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(236, 240, 241, 0.95) 100%);
          border: 1px solid rgba(26, 82, 118, 0.2);
        }
        
        .card-2 {
          top: 20%;
          right: 0;
          animation-delay: 2s;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(236, 240, 241, 0.95) 100%);
          border: 1px solid rgba(26, 82, 118, 0.2);
        }
        
        .card-3 {
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          animation-delay: 4s;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(236, 240, 241, 0.95) 100%);
          border: 1px solid rgba(26, 82, 118, 0.2);
        }
        
        .card-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
        }
        
        .floating-card h4 {
          font-size: 1.2rem;
          font-weight: 600;
          margin: 0;
          color: #1a5276;
        }
        
        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
        }
        
        .scroll-line {
          width: 2px;
          height: 40px;
          background: linear-gradient(to bottom, rgba(26, 82, 118, 0.8), transparent);
          animation: scroll-line 2s infinite;
        }
        
        /* Features Section */
        .features {
          padding: 8rem 2rem;
          background: white;
          position: relative;
        }
        
        .section-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 6rem;
        }
        
        .section-header h2 {
          font-size: 2.8rem;
          margin-bottom: 1rem;
          color: #1a5276;
          position: relative;
          display: inline-block;
        }
        
        .section-header h2::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #1a5276, #2874a6);
          border-radius: 2px;
        }
        
        .section-header p {
          font-size: 1.2rem;
          color: #2c3e50;
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .feature-item {
          text-align: center;
          padding: 3rem 2rem;
          border-radius: 20px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          background: white;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
        
        .feature-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(90deg, #1a5276, #2874a6);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        
        .feature-item:hover::before {
          transform: scaleX(1);
        }
        
        .feature-item:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }
        
        .feature-icon {
          margin-bottom: 2rem;
        }
        
        .icon-wrapper {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(26, 82, 118, 0.1);
          position: relative;
        }
        
        .icon-wrapper::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid rgba(26, 82, 118, 0.2);
          animation: pulse-ring 2s infinite;
        }
        
        .feature-item h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #1a5276;
        }
        
        .feature-item p {
          color: #2c3e50;
          line-height: 1.6;
        }
        
        /* Stats Section */
        .stats {
          position: relative;
          background: linear-gradient(135deg, #1a5276 0%, #2c3e50 100%);
          padding: 6rem 2rem;
          color: white;
          overflow: hidden;
        }
        
        .stats-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .stats-gradient {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at top right, rgba(41, 128, 185, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at bottom left, rgba(52, 152, 219, 0.2) 0%, transparent 50%);
        }
        
        .stats-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 2;
        }
        
        .stat-item {
          padding: 2rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }
        
        .stat-item:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }
        
        .stat-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }
        
        .stat-item h3 {
          font-size: 3rem;
          margin-bottom: 0.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, #fff, #a5d6ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .stat-item p {
          font-size: 1.1rem;
          opacity: 0.9;
        }
        
        /* CTA Section */
        .cta-section {
          position: relative;
          padding: 8rem 2rem;
          text-align: center;
          overflow: hidden;
        }
        
        .cta-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .cta-gradient {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }
        
        .cta-content {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        
        .cta-content h2 {
          font-size: 2.8rem;
          margin-bottom: 1rem;
          color: #1a5276;
        }
        
        .cta-content p {
          font-size: 1.2rem;
          color: #2c3e50;
          margin-bottom: 2.5rem;
        }
        
        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        
        .btn-large {
          padding: 1.2rem 2.5rem;
          font-size: 1.1rem;
        }
        
        .btn-outline-large {
          padding: 1.2rem 2.5rem;
          font-size: 1.1rem;
          background: transparent;
          color: #1a5276;
          border: 2px solid #1a5276;
        }
        
        .btn-outline-large:hover {
          background: #1a5276;
          color: white;
        }
        
        /* Animation Classes */
        .observe {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease;
        }
        
        .animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        
        /* Animations */
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 0.5;
          }
        }
        
        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        
        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        @keyframes particle-float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-15px) translateX(10px);
          }
          50% {
            transform: translateY(5px) translateX(-5px);
          }
          75% {
            transform: translateY(10px) translateX(-10px);
          }
        }
        
        @keyframes scroll-line {
          0% {
            height: 0;
            opacity: 0;
          }
          50% {
            height: 40px;
            opacity: 1;
          }
          100% {
            height: 0;
            opacity: 0;
            transform: translateY(20px);
          }
        }
        
        /* Responsive Design */
        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }
          
          .hero-title {
            font-size: 2.8rem;
          }
          
          .hero-cta {
            justify-content: center;
          }
          
          .hero-visual {
            height: 300px;
          }
        }
        
        @media (max-width: 768px) {
          .hero {
            padding: 4rem 1.5rem;
            min-height: 90vh;
          }
          
          .hero-title {
            font-size: 2.3rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
          
          .hero-cta {
            flex-direction: column;
            align-items: center;
          }
          
          .features {
            padding: 4rem 1.5rem;
          }
          
          .section-header h2 {
            font-size: 2.2rem;
          }
          
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .floating-card {
            position: relative;
            margin-bottom: 1rem;
            animation: none;
          }
          
          .hero-visual {
            display: flex;
            flex-direction: column;
            height: auto;
          }
          
          .stats-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 480px) {
          .stats-container {
            grid-template-columns: 1fr;
          }
          
          .feature-item {
            padding: 2rem 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;