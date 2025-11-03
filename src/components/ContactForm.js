import React, { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, message } = formData;

    // ✅ WhatsApp message text
    const text = `🚖 *New Cab Booking Inquiry* 🚖%0A%0A` +
                 `👤 *Name:* ${name}%0A` +
                 `📧 *Email:* ${email}%0A` +
                 `📞 *Phone:* ${phone}%0A` +
                 `💬 *Message:* ${message}`;

    // ✅ Your WhatsApp number (with country code, without +)
    const phoneNumber = '916394500023';

    // ✅ Open WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');

    // ✅ Clear form after sending
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Book Cabs with Ease!</h2>
      <p className="contact-subtitle">
        Fill out the form below and we’ll reach out to you on WhatsApp shortly.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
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
        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="btn submit-btn">
          📲 Send Message
        </button>
      </form>
    </section>
  );
}
