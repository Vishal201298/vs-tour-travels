import React, { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* 🔹 Top Contact Bar */}
      <div className="topbar">
        <a href="tel:+916394500023" className="phone-link">
          📞 Call Us: 6394500023
        </a>
      </div>

      {/* 🔹 Main Navbar */}
      <nav className="navbar">
        <div className="logo">VS TOUR & TRAVELS</div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? '✖' : '☰'}
        </div>

        {/* 🔹 Overlay when menu is open */}
        {isOpen && <div className="overlay" onClick={closeMenu}></div>}

        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#cabs" onClick={closeMenu}>Our Cabs</a></li>
          <li><a href="#review" onClick={closeMenu}>Review</a></li>
          <li><a href="#payment" onClick={closeMenu}>Payment</a></li>          
          <li><a href="#contact" onClick={closeMenu}>Contact Us</a></li>         
        </ul>
      </nav>
    </>
  );
}
