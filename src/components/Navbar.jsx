import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          Municipal Services
        </Link>

        <button
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/certificates" className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
              Certificates
            </NavLink>
          </li>
          <li>
            <NavLink to="/taxes" className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
              Taxes
            </NavLink>
          </li>

          <li>
          <NavLink 
            to="/grievances"   // ✅ updated path
            className={({ isActive }) => (isActive ? 'active' : undefined)} 
            onClick={closeMenu}
          >
            Grievances   {/* ✅ updated name */}
          </NavLink>
          </li>
          <li>
            <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
              Admin
            </NavLink>
          </li>
        </ul>
      </nav>

      <style jsx>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 2rem;
          background: linear-gradient(90deg, #1a5276, #2874a6);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          height: 80px;
          position: relative;
          z-index: 1000;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          text-decoration: none;
          letter-spacing: 0.5px;
        }
        
        .nav-links {
          display: flex;
          list-style: none;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }
        
        .nav-links a {
          color: #fff;
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          padding: 0.8rem 1rem;
          border-radius: 6px;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .nav-links a:hover {
          background: rgba(255, 255, 255, 0.15);
          color: #f8f9fa;
        }
        
        .nav-links a.active {
          color: #ffffff;
          font-weight: 600;
        }
        
        .nav-links a.active::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 50%;
          height: 3px;
          background: #f1c40f;
          border-radius: 2px;
        }
        
        .mobile-toggle {
          display: none;
          flex-direction: column;
          justify-content: space-around;
          width: 30px;
          height: 30px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        
        .mobile-toggle span {
          width: 30px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }
        
        @media (max-width: 768px) {
          .mobile-toggle {
            display: flex;
          }
          
          .nav-links {
            position: fixed;
            top: 80px;
            left: 0;
            width: 100%;
            flex-direction: column;
            background: #1a5276;
            padding: 1rem 0 2rem;
            gap: 0.5rem;
            clip-path: polygon(0 0, 100% 0, 100% 0, 0 0);
            transition: clip-path 0.4s ease-in-out;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          }
          
          .nav-links.open {
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          }
          
          .nav-links li {
            width: 100%;
            text-align: center;
          }
          
          .nav-links a {
            padding: 1rem;
            display: block;
            border-radius: 0;
          }
          
          .nav-links a.active::after {
            display: none;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
