import React from "react";
import "./PaymentSection.css";
import qr from "../assets/images/Payment.jpeg"; 

export default function PaymentSection() {
  return (
    <section id="payment" className="payment-section">
      <h2>Pay & Confirm Your Cab Booking</h2>
      <p>
        Scan the QR code below to make a secure advance payment and confirm your cab booking instantly.
      </p>

      <div className="payment-container">
        <img src={qr} alt="Payment QR Code" className="qr-image" />

        <div className="payment-details">
          <h3>UPI Payment Details</h3>
          <p><strong>Account Name:</strong> Vishal Yadav</p>
          <p><strong>UPI ID:</strong> 99834889121408@ybl</p>
          <p><strong>Phone:</strong> 9983488912</p>
          <a
            href="https://wa.me/6394500023?text=I%20have%20completed%20payment%20for%20cab%20booking"
            className="btn whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-whatsapp"></i> Share Payment Confirmation
          </a>
        </div>
      </div>
    </section>
  );
}
