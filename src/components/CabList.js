import React, { useState } from 'react';
import './CabList.css';
import swift from '../assets/images/swift-dzire-white.png';
import ertiga from '../assets/images/ertiga-white.png';
import innova from '../assets/images/innova-white.png';
import amaze from '../assets/images/swift-dzire-white.png';
import crysta from '../assets/images/innova-white.png';
import traveller17 from '../assets/images/traveller-17-white.jpg.png';
import traveller26 from '../assets/images/traveller-17-white.jpg.png';

export default function CabList() {
  const [showForm, setShowForm] = useState(false);
  const [selectedCab, setSelectedCab] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    drop: '',
    date: ''
  });

  const cabs = [
    { name: 'Swift Dzire', price: '₹11/Km', image: swift },
    { name: 'Ertiga', price: '₹13/Km', image: ertiga },
    { name: 'Toyota Innova', price: '₹15/Km', image: innova },
    { name: 'Honda Amaze', price: '₹12/Km', image: amaze },
    { name: 'Toyota Crysta', price: '₹17/Km', image: crysta },
    { name: 'Traveller 17-Seater', price: '₹25/Km', image: traveller17 },
    { name: 'Traveller 26-Seater', price: '₹32/Km', image: traveller26 },
  ];

  // 🟢 Open form popup when clicking on "Book Cab Now"
  const handleBookClick = (cabName) => {
    setSelectedCab(cabName);
    setShowForm(true);
  };

  // 🟢 Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🟢 Handle form submission (send to WhatsApp + scroll to payment)
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, pickup, drop, date } = formData;
    const phoneNumber = '916394500023'; // ✅ With country code (91 for India)

    const text = `🚗 *New Cab Booking Inquiry* 🚗%0A%0A` +
      `🚘 *Cab:* ${selectedCab}%0A` +
      `👤 *Name:* ${name}%0A` +
      `📞 *Phone:* ${phone}%0A` +
      `📍 *Pickup:* ${pickup}%0A` +
      `🏁 *Drop:* ${drop}%0A` +
      `📅 *Date:* ${date}%0A%0A` +
      `💳 *To confirm your booking, please complete advance payment below:*👇%0A` +
      `https://yourwebsite.com/#payment`;

    // Open WhatsApp chat
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');

    // Clear and close form
    setFormData({ name: '', phone: '', pickup: '', drop: '', date: '' });
    setShowForm(false);

    // Smooth scroll to payment section
    const paymentSection = document.getElementById('payment');
    if (paymentSection) {
      paymentSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cabs" className="cab-list">
      <h2>Our Cab Booking Service</h2>
      <div className="cab-container">
        {cabs.map((cab, index) => (
          <div className="cab-card" key={index}>
            <img src={cab.image} alt={cab.name} />
            <h3>{cab.name}</h3>
            <p>{cab.price}</p>
            <button onClick={() => handleBookClick(cab.name)}>
              Book Cab Now
            </button>
          </div>
        ))}
      </div>

      {/* 🟡 Popup Booking Form */}
      {showForm && (
        <div className="booking-popup">
          <div className="booking-form">
            <h3>Book {selectedCab}</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="pickup"
                placeholder="Pickup Location"
                value={formData.pickup}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="drop"
                placeholder="Drop Location"
                value={formData.drop}
                onChange={handleChange}
                required
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <div className="form-buttons">
                <button type="submit" className="btn submit-btn">
                  Send on WhatsApp
                </button>
                <button
                  type="button"
                  className="btn cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
