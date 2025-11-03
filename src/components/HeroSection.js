import React from 'react';
import './HeroSection.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Fast & Easy Cab Booking Service at Your Fingertips!</h1>
        <p>We provide the best cab service in all of Uttar Pradesh</p>
        <p>Reliable, Safe & Comfortable Travel Experience with VS TOUR & TRAVELS</p>

        <div className="hero-buttons">
          <a href="https://wa.me/6394500023" className="btn whatsapp" target="_blank" rel="noreferrer">
            <i className="fab fa-whatsapp"></i> WhatsApp Us
          </a>
          <a href="tel:+916394500023" className="btn call">
            <i className="fas fa-phone-alt"></i> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
